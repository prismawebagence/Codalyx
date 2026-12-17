// Télécharge une photo de couverture Pexels pour un article et la convertit
// en WebP 1280 px de large dans public/blog/<slug>.webp (même format que les
// couvertures existantes). Affiche le crédit et l'alt Pexels à reprendre dans posts.ts.
//
//   PEXELS_API_KEY=... node scripts/seo/fetch-cover.mjs <slug> "requête en anglais" [index]
//
// `index` (0 par défaut) permet de prendre la 2e, 3e… photo si la 1re ne convient pas.

import sharp from "sharp";

const [slug, query, index = "0"] = process.argv.slice(2);
const key = process.env.PEXELS_API_KEY;

if (!slug || !query) {
  console.error('Usage : node scripts/seo/fetch-cover.mjs <slug> "requête" [index]');
  process.exit(1);
}
if (!key) {
  console.error("PEXELS_API_KEY absente : réutilise une image existante de public/blog/ (voir le guide).");
  process.exit(2);
}

const params = new URLSearchParams({ query, orientation: "landscape", per_page: "10", size: "large" });
const res = await fetch(`https://api.pexels.com/v1/search?${params}`, { headers: { Authorization: key } });
if (!res.ok) {
  console.error(`Pexels : HTTP ${res.status}`);
  process.exit(1);
}
const photo = (await res.json()).photos?.[Number(index)];
if (!photo) {
  console.error("Aucune photo trouvée pour cette requête.");
  process.exit(1);
}

const img = await fetch(photo.src.large2x);
const out = `public/blog/${slug}.webp`;
await sharp(Buffer.from(await img.arrayBuffer()))
  .resize({ width: 1280, withoutEnlargement: true })
  .webp({ quality: 78 })
  .toFile(out);

console.log(
  JSON.stringify(
    {
      src: `/blog/${slug}.webp`,
      pexelsAlt: photo.alt,
      credit: `${photo.photographer} / Pexels`,
      pexelsUrl: photo.url,
    },
    null,
    2,
  ),
);
