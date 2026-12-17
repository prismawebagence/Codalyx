// Garde-fou SEO : crawl toutes les pages du sitemap d'un serveur (local en CI,
// ou la prod) et échoue (exit 1) s'il y a au moins une erreur bloquante.
//
//   node scripts/seo/check-site.mjs                      -> http://localhost:3000
//   node scripts/seo/check-site.mjs https://prismaweb.fr

import { auditSite, countIssues } from "./lib/onpage.mjs";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");

const pages = await auditSite(base);
const { errors, warnings } = countIssues(pages);

const lines = [`## Audit SEO on-page — ${base}`, "", `${pages.length} pages, ${errors} erreur(s), ${warnings} avertissement(s)`, ""];
for (const p of pages) {
  if (p.issues.length === 0) continue;
  lines.push(`**${new URL(p.url).pathname}**`);
  for (const i of p.issues) lines.push(`- ${i.level === "error" ? "❌" : "⚠️"} ${i.message}`);
  lines.push("");
}
const report = lines.join("\n");
console.log(report);

// Résumé visible directement dans l'onglet GitHub Actions.
if (process.env.GITHUB_STEP_SUMMARY) {
  const { appendFile } = await import("node:fs/promises");
  await appendFile(process.env.GITHUB_STEP_SUMMARY, report + "\n");
}

process.exit(errors > 0 ? 1 : 0);
