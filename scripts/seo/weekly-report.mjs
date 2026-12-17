// Rapport SEO hebdomadaire de prismaweb.fr, envoyé sur WhatsApp.
// Lancé chaque lundi par .github/workflows/seo-weekly-report.yml
// (ou à la main : npm run seo:report).
//
// Sources : crawl on-page du sitemap, PageSpeed Insights (mobile),
// Google Search Console, état du blog (posts.ts + articles en attente).
// Chaque source est indépendante : si l'une échoue, le rapport part quand même.
//
// Options (utilisées par l'agent seo-analyste) :
//   --no-send        n'envoie pas le WhatsApp (affiche seulement le message)
//   --json <fichier> écrit toutes les données collectées dans ce fichier JSON

import { appendFile, writeFile } from "node:fs/promises";
import { auditSite, countIssues } from "./lib/onpage.mjs";
import { fetchPsi } from "./lib/psi.mjs";
import { fetchGsc } from "./lib/gsc.mjs";
import { sendWhatsApp } from "./lib/whatsapp.mjs";
import { computeVerdict } from "./lib/verdict.mjs";
import { posts } from "../../src/lib/posts.ts";

const SITE = (process.env.SITE_URL || "https://prismaweb.fr").replace(/\/$/, "");
const PSI_PAGES = [
  { label: "Accueil", path: "/" },
  { label: "Offres", path: "/offres" },
];

const nf = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
const frDate = (iso) => new Date(iso).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" });
const pct = (cur, prev) => (prev ? `${cur >= prev ? "+" : ""}${nf.format(((cur - prev) / prev) * 100)} %` : "—");
const delta = (cur, prev) => `${cur - prev >= 0 ? "+" : ""}${nf.format(cur - prev)}`;

async function safe(label, fn) {
  try {
    return { ok: true, value: await fn() };
  } catch (err) {
    console.error(`⚠️ ${label} : ${err.message}`);
    return { ok: false, error: err.message };
  }
}

// ---------------------------------------------------------------- collecte
const [onpageR, gscR, prsR] = await Promise.all([
  safe("Audit on-page", () => auditSite(SITE)),
  safe("Search Console", () => fetchGsc()),
  safe("Pull Requests", async () => {
    const repo = process.env.GITHUB_REPOSITORY || "prismawebagence/Codalyx";
    const headers = process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
    const res = await fetch(`https://api.github.com/repos/${repo}/pulls?state=open&per_page=50`, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    // Dépôt public : n'importe qui peut ouvrir une PR depuis un fork avec une
    // branche « article/… ». On ne liste que les branches poussées dans CE dépôt
    // (donc par toi ou l'agent), pour ne jamais relayer une fausse demande de validation.
    return (await res.json()).filter(
      (pr) => /^(article|seo)\//.test(pr.head.ref) && pr.head.repo?.full_name === repo,
    );
  }),
]);

// PageSpeed en série : l'API n'aime pas les rafales.
const psi = [];
for (const p of PSI_PAGES) {
  const r = await safe(`PageSpeed ${p.label}`, () => fetchPsi(SITE + p.path));
  if (r.ok) psi.push({ ...p, ...r.value });
}

const pages = onpageR.ok ? onpageR.value : [];
const onpage = onpageR.ok ? countIssues(pages) : { errors: 1, warnings: 0 };
const gsc = gscR.ok ? gscR.value : null;
const lastPost = [...posts].sort((a, b) => b.datePublished.localeCompare(a.datePublished))[0];
const daysSinceLastPost = lastPost
  ? Math.floor((Date.now() - new Date(lastPost.datePublished).getTime()) / 86_400_000)
  : Infinity;

const verdict = computeVerdict({ onpage, psi, gsc, daysSinceLastPost });

// ---------------------------------------------------------------- message WhatsApp (court)
const today = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
const m = [];
m.push(`*📊 SEO hebdo — ${new URL(SITE).host}* (${today})`);
m.push(`${verdict.emoji} ${verdict.reason}`);
m.push("");

m.push(`*🛠 Santé technique*`);
if (!onpageR.ok) m.push(`❌ Audit impossible : ${onpageR.error}`);
else {
  m.push(`${pages.length} pages · ${onpage.errors} erreur(s) · ${onpage.warnings} avertissement(s)`);
  const worst = pages
    .flatMap((p) => p.issues.map((i) => ({ ...i, path: new URL(p.url).pathname })))
    .sort((a, b) => (a.level === b.level ? 0 : a.level === "error" ? -1 : 1))
    .slice(0, 4);
  for (const i of worst) m.push(`${i.level === "error" ? "❌" : "⚠️"} ${i.path} : ${i.message}`);
}
m.push("");

m.push(`*⚡ PageSpeed mobile*`);
if (psi.length === 0) m.push("Indisponible cette semaine");
for (const p of psi) {
  m.push(
    `${p.label} : Perf ${p.scores.performance} · SEO ${p.scores.seo} · Access. ${p.scores.accessibility} · LCP ${nf.format(p.lcp)} s`,
  );
}
m.push("");

m.push(`*🔎 Search Console* (7 j vs 7 j préc.)`);
if (!gscR.ok) m.push(`❌ Erreur : ${gscR.error.slice(0, 120)}`);
else if (!gsc) m.push("Pas encore branchée (voir docs/seo-automatisation.md)");
else {
  const { current: c, previous: p } = gsc;
  m.push(`Clics ${c.clicks} (${delta(c.clicks, p.clicks)}) · Impr. ${c.impressions} (${pct(c.impressions, p.impressions)})`);
  // Position : plus petit = mieux, d'où le sens inversé de la flèche.
  const posMove = p.position ? (c.position <= p.position ? "▲" : "▼") + nf.format(Math.abs(c.position - p.position)) : "";
  m.push(`Position moyenne ${nf.format(c.position)} ${posMove}`);
  if (gsc.opportunities.length) {
    m.push(`🎯 À pousser (pos. 8-20) :`);
    for (const o of gsc.opportunities.slice(0, 4))
      m.push(`• « ${o.query} » pos ${nf.format(o.position)}, ${o.impressions} impr.`);
  }
}
m.push("");

m.push(`*📝 Blog*`);
if (lastPost) m.push(`Dernier article il y a ${daysSinceLastPost} j : ${lastPost.title.slice(0, 60)}`);
if (prsR.ok) {
  for (const pr of prsR.value) m.push(`⏳ À valider : ${pr.title}\n${pr.html_url}`);
  if (prsR.value.length === 0) m.push("Aucun article en attente de validation");
}

const message = m.join("\n");

// ---------------------------------------------------------------- rapport détaillé (GitHub)
if (process.env.GITHUB_STEP_SUMMARY) {
  const d = [`# Rapport SEO — ${SITE}`, "", `**${verdict.emoji} ${verdict.reason}**`, "", "## Pages", ""];
  d.push("| Page | Problèmes |", "|---|---|");
  for (const p of pages)
    d.push(
      `| ${new URL(p.url).pathname} | ${p.issues.map((i) => `${i.level === "error" ? "❌" : "⚠️"} ${i.message}`).join("<br>") || "✅"} |`,
    );
  if (gsc) {
    d.push("", `## Search Console (${frDate(gsc.period.startDate)} → ${frDate(gsc.period.endDate)})`, "");
    d.push("| Requête | Position | Impressions | Clics |", "|---|---|---|---|");
    for (const o of gsc.opportunities) d.push(`| ${o.query} | ${nf.format(o.position)} | ${o.impressions} | ${o.clicks} |`);
    d.push("", "| Top pages | Clics | Impressions |", "|---|---|---|");
    for (const t of gsc.topPages) d.push(`| ${t.page} | ${t.clicks} | ${t.impressions} |`);
  }
  d.push("", "## Message WhatsApp", "", "```", message, "```");
  await appendFile(process.env.GITHUB_STEP_SUMMARY, d.join("\n") + "\n");
}

const args = process.argv.slice(2);
const jsonIdx = args.indexOf("--json");
if (jsonIdx !== -1 && args[jsonIdx + 1]) {
  await writeFile(
    args[jsonIdx + 1],
    JSON.stringify(
      {
        site: SITE,
        generatedAt: new Date().toISOString(),
        verdict,
        onpage: { ...onpage, pages: pages.map((p) => ({ url: p.url, issues: p.issues })) },
        psi,
        gsc,
        gscError: gscR.ok ? null : gscR.error,
        blog: { posts: posts.length, lastPost: lastPost?.slug ?? null, daysSinceLastPost },
        pendingPrs: prsR.ok ? prsR.value.map((pr) => ({ title: pr.title, url: pr.html_url })) : null,
        whatsappMessage: message,
      },
      null,
      2,
    ),
  );
  console.log(`Données écrites dans ${args[jsonIdx + 1]}`);
}

if (args.includes("--no-send")) console.log(message);
else await sendWhatsApp(message);
