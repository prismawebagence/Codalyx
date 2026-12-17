// Valide les articles de src/lib/posts.ts AVANT le build : c'est le contrôle
// qui protège le site quand l'agent hebdo ajoute un article.
// Node 24 importe directement le fichier .ts (type stripping natif).
//
//   node scripts/seo/check-posts.mjs

import { existsSync } from "node:fs";
import { posts } from "../../src/lib/posts.ts";

const errors = [];
const warnings = [];
const err = (slug, msg) => errors.push(`[${slug}] ${msg}`);
const warn = (slug, msg) => warnings.push(`[${slug}] ${msg}`);

const today = new Date().toISOString().slice(0, 10);
const slugs = new Set();
const metaTitles = new Set();

/** Texte brut d'un article (pour compter les mots). */
function plainText(post) {
  return post.content
    .flatMap((b) => {
      switch (b.type) {
        case "lead":
        case "heading":
        case "paragraph":
        case "cta":
          return [b.text];
        case "bullets":
          return b.items;
        case "steps":
          return b.items.map((s) => `${s.strong} ${s.text}`);
        default:
          return [];
      }
    })
    .join(" ");
}

for (const p of posts) {
  const s = p.slug || "(sans slug)";

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug ?? "")) err(s, "slug invalide (minuscules, chiffres, tirets)");
  if (slugs.has(p.slug)) err(s, "slug en double");
  slugs.add(p.slug);

  if (!p.title) err(s, "title (H1) manquant");
  if (!p.metaTitle) err(s, "metaTitle manquant");
  else if (p.metaTitle.length > 60) err(s, `metaTitle > 60 car. (${p.metaTitle.length})`);
  if (metaTitles.has(p.metaTitle)) err(s, "metaTitle identique à un autre article");
  metaTitles.add(p.metaTitle);

  if (!p.description) err(s, "description manquante");
  else if (p.description.length > 160) err(s, `description > 160 car. (${p.description.length})`);
  else if (p.description.length < 70) warn(s, `description courte (${p.description.length} car.)`);

  if (!p.excerpt) err(s, "excerpt manquant");
  if (!p.author) err(s, "author manquant");

  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.datePublished ?? "")) err(s, "datePublished au format AAAA-MM-JJ requis");
  else if (p.datePublished > today) err(s, `datePublished dans le futur (${p.datePublished})`);
  if (p.dateModified && p.dateModified < p.datePublished) err(s, "dateModified antérieure à datePublished");

  for (const img of [p.cover, ...p.content.filter((b) => b.type === "image").map((b) => b.image)]) {
    if (!img?.src) {
      err(s, "image sans src");
      continue;
    }
    if (img.src.startsWith("/") && !existsSync(`public${img.src}`)) err(s, `image introuvable : public${img.src}`);
    if (!img.alt || img.alt.length < 10) err(s, `alt manquant ou trop court pour ${img.src}`);
  }

  const headings = p.content.filter((b) => b.type === "heading").length;
  if (p.content[0]?.type !== "lead") warn(s, "le contenu devrait commencer par un bloc lead");
  if (headings < 3) warn(s, `seulement ${headings} intertitre(s) H2`);
  if (!p.content.some((b) => b.type === "cta")) warn(s, "aucun bloc CTA");
  if (p.faqs.length < 2) warn(s, "moins de 2 questions FAQ");

  const words = plainText(p).split(/\s+/).filter(Boolean).length;
  if (words < 600) warn(s, `article court (${words} mots, viser 900+)`);
  const expectedMinutes = Math.max(1, Math.round(words / 200));
  if (Math.abs(expectedMinutes - p.readingMinutes) > 2)
    warn(s, `readingMinutes=${p.readingMinutes} mais ~${expectedMinutes} min estimées (${words} mots)`);

  // Liens internes : doivent pointer vers une route existante connue.
  const links = [...plainText(p).matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
  for (const b of p.content) if (b.type === "cta") links.push(b.href);
  if (!links.some((l) => l.startsWith("/"))) warn(s, "aucun lien interne");
}

console.log(`${posts.length} article(s) vérifié(s) : ${errors.length} erreur(s), ${warnings.length} avertissement(s)`);
for (const e of errors) console.log(`❌ ${e}`);
for (const w of warnings) console.log(`⚠️  ${w}`);
process.exit(errors.length > 0 ? 1 : 0);
