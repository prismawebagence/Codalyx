// PageSpeed Insights (Lighthouse hébergé par Google), stratégie mobile.
// PSI_API_KEY est optionnelle mais recommandée : sans clé, Google limite
// fortement le nombre d'appels et renvoie souvent HTTP 429.

const CATEGORIES = ["performance", "seo", "accessibility", "best-practices"];

export async function fetchPsi(url) {
  const params = new URLSearchParams({ url, strategy: "mobile" });
  for (const c of CATEGORIES) params.append("category", c);
  if (process.env.PSI_API_KEY) params.set("key", process.env.PSI_API_KEY);

  const res = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${params}`, {
    signal: AbortSignal.timeout(120_000),
  });
  if (!res.ok) throw new Error(`PageSpeed : HTTP ${res.status}`);
  const json = await res.json();
  const lh = json.lighthouseResult;

  const scores = Object.fromEntries(
    CATEGORIES.map((c) => [c, Math.round((lh.categories[c]?.score ?? 0) * 100)]),
  );
  return {
    scores,
    lcp: lh.audits["largest-contentful-paint"]?.numericValue / 1000,
    cls: lh.audits["cumulative-layout-shift"]?.numericValue,
    // Données terrain (vrais visiteurs Chrome) : souvent absentes sur un petit site.
    fieldLcpCategory: json.loadingExperience?.metrics?.LARGEST_CONTENTFUL_PAINT_MS?.category ?? null,
  };
}
