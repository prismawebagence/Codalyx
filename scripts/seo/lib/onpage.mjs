// Audit on-page léger et sans dépendance, partagé par le garde-fou CI
// (scripts/seo/check-site.mjs) et le rapport hebdo (scripts/seo/weekly-report.mjs).
// On parse le HTML par expressions régulières : suffisant pour NOTRE site, dont
// on maîtrise le balisage, et ça évite d'ajouter une dépendance au projet.

const PROD_ORIGIN = "https://prismaweb.fr";

/** Décode les entités HTML les plus courantes (titres, descriptions). */
function decode(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function stripTags(s) {
  return decode(s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
}

/** Récupère l'attribut `attr` de la première balise <meta|link> correspondant au filtre. */
function tagAttr(html, tag, matchAttr, matchValue, attr) {
  const re = new RegExp(`<${tag}\\b[^>]*>`, "gi");
  for (const m of html.matchAll(re)) {
    const t = m[0];
    const mv = t.match(new RegExp(`${matchAttr}=["']([^"']*)["']`, "i"));
    if (mv && mv[1].toLowerCase() === matchValue.toLowerCase()) {
      const v = t.match(new RegExp(`\\b${attr}=["']([^"']*)["']`, "i"));
      return v ? decode(v[1]) : "";
    }
  }
  return null;
}

/** Extrait les infos SEO d'une page HTML. */
export function extract(html) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  // Pour le H1 on retire les balises SANS insérer d'espace : des <span> collés
  // s'affichent collés à l'écran (« Votresiteinternet »), on veut le détecter.
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    decode(m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ")),
  );
  const jsonLd = [
    ...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi),
  ].map((m) => m[1]);
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);

  return {
    lang: html.match(/<html[^>]*\blang=["']([^"']+)["']/i)?.[1] ?? null,
    title: title ? stripTags(title[1]) : null,
    description: tagAttr(html, "meta", "name", "description", "content"),
    robots: tagAttr(html, "meta", "name", "robots", "content"),
    canonical: tagAttr(html, "link", "rel", "canonical", "href"),
    ogTitle: tagAttr(html, "meta", "property", "og:title", "content"),
    ogImage: tagAttr(html, "meta", "property", "og:image", "content"),
    h1s,
    jsonLd,
    imgsWithoutAlt: imgs.filter((t) => !/\balt=/i.test(t)).length,
  };
}

/**
 * Vérifie une page. Retourne une liste de problèmes
 * { level: "error" | "warn", code, message }.
 * - error : bloque le déploiement (garde-fou) / alerte rouge (rapport).
 * - warn  : à corriger, mais non bloquant.
 */
export function checkPage(url, status, html) {
  const issues = [];
  const add = (level, code, message) => issues.push({ level, code, message });

  if (status !== 200) {
    add("error", "http-status", `HTTP ${status}`);
    return { issues, data: null };
  }
  const d = extract(html);

  if (!d.lang) add("warn", "lang", "attribut <html lang> absent");

  if (!d.title) add("error", "title-missing", "balise <title> absente");
  else if (d.title.length > 65) add("warn", "title-long", `title trop long (${d.title.length} car.)`);
  else if (d.title.length < 15) add("warn", "title-short", `title trop court (${d.title.length} car.)`);

  if (!d.description) add("error", "desc-missing", "meta description absente");
  else if (d.description.length > 165)
    add("warn", "desc-long", `meta description trop longue (${d.description.length} car.)`);
  else if (d.description.length < 50)
    add("warn", "desc-short", `meta description trop courte (${d.description.length} car.)`);

  if (d.robots && /noindex/i.test(d.robots)) add("error", "noindex", "page du sitemap en noindex");

  if (!d.canonical) add("warn", "canonical-missing", "pas de canonical");
  else {
    const canonPath = new URL(d.canonical, PROD_ORIGIN).pathname.replace(/\/$/, "");
    const pagePath = new URL(url).pathname.replace(/\/$/, "");
    if (canonPath !== pagePath) add("warn", "canonical-mismatch", `canonical pointe vers ${d.canonical}`);
  }

  if (d.h1s.length === 0) add("error", "h1-missing", "aucun H1");
  else if (d.h1s.length > 1) add("warn", "h1-multiple", `${d.h1s.length} H1 sur la page`);
  // Bug déjà rencontré : H1 animé mot par mot rendu sans espaces.
  if (d.h1s.some((h) => h.length > 25 && !h.includes(" ")))
    add("error", "h1-no-spaces", "H1 sans espaces (animation mot par mot cassée ?)");

  for (const raw of d.jsonLd) {
    try {
      const parsed = JSON.parse(raw);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      if (items.some((i) => !i["@context"] && !i["@graph"]))
        add("warn", "jsonld-context", "bloc JSON-LD sans @context");
    } catch {
      add("error", "jsonld-invalid", "bloc JSON-LD non parsable");
    }
  }

  if (!d.ogTitle) add("warn", "og-title", "og:title absent");
  if (!d.ogImage) add("warn", "og-image", "og:image absente");
  if (d.imgsWithoutAlt > 0) add("warn", "img-alt", `${d.imgsWithoutAlt} image(s) sans attribut alt`);

  return { issues, data: d };
}

/** Lit le sitemap de `base` et renvoie les URLs réécrites sur `base`. */
export async function sitemapUrls(base) {
  const res = await fetch(`${base}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml inaccessible (HTTP ${res.status})`);
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (locs.length === 0) throw new Error("sitemap.xml vide");
  return locs.map((loc) => {
    const u = new URL(loc);
    return `${base}${u.pathname}${u.search}`;
  });
}

/**
 * Crawl toutes les pages du sitemap et vérifie chacune.
 * Ajoute aussi les contrôles transverses (titles / descriptions dupliqués).
 */
export async function auditSite(base, { concurrency = 4 } = {}) {
  const urls = await sitemapUrls(base);
  const pages = [];
  let i = 0;
  async function worker() {
    while (i < urls.length) {
      const url = urls[i++];
      try {
        let res = await fetch(url, { redirect: "manual" });
        const redirectIssues = [];
        // Une URL du sitemap qui redirige = signal contradictoire pour Google.
        // On le signale, puis on suit la redirection pour auditer quand même la page.
        if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
          const target = new URL(res.headers.get("location"), url).href;
          redirectIssues.push({
            level: "error",
            code: "sitemap-redirect",
            message: `URL du sitemap redirige (${res.status}) vers ${target}`,
          });
          res = await fetch(target);
        }
        const html = res.status === 200 ? await res.text() : "";
        const result = checkPage(url, res.status, html);
        result.issues.unshift(...redirectIssues);
        pages.push({ url, ...result });
      } catch (err) {
        pages.push({
          url,
          issues: [{ level: "error", code: "fetch", message: String(err.message ?? err) }],
          data: null,
        });
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  pages.sort((a, b) => a.url.localeCompare(b.url));

  for (const field of ["title", "description"]) {
    const seen = new Map();
    for (const p of pages) {
      const v = p.data?.[field];
      if (!v) continue;
      if (seen.has(v)) {
        p.issues.push({
          level: "warn",
          code: `${field}-duplicate`,
          message: `${field} identique à ${new URL(seen.get(v)).pathname}`,
        });
      } else seen.set(v, p.url);
    }
  }
  return pages;
}

export function countIssues(pages) {
  let errors = 0;
  let warnings = 0;
  for (const p of pages)
    for (const i of p.issues) {
      if (i.level === "error") errors++;
      else warnings++;
    }
  return { errors, warnings };
}
