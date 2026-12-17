// Google Search Console via un compte de service (JWT signé avec node:crypto,
// sans dépendance). Variables d'environnement :
//   GSC_SERVICE_ACCOUNT_JSON  contenu JSON complet de la clé du compte de service
//   GSC_SITE_URL              propriété GSC (défaut : "sc-domain:prismaweb.fr")

import { createSign } from "node:crypto";

const b64url = (s) => Buffer.from(s).toString("base64url");

async function accessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: "https://www.googleapis.com/auth/webmasters.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const signature = createSign("RSA-SHA256").update(`${header}.${claims}`).sign(sa.private_key, "base64url");

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claims}.${signature}`,
    }),
  });
  if (!res.ok) throw new Error(`OAuth Google : HTTP ${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

const isoDay = (d) => d.toISOString().slice(0, 10);
const daysAgo = (n) => new Date(Date.now() - n * 86_400_000);

/**
 * Compare les 7 derniers jours disponibles aux 7 jours précédents
 * (GSC a ~3 jours de retard) et liste les requêtes « presque en page 1 ».
 * Retourne null si GSC n'est pas configuré.
 */
export async function fetchGsc() {
  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  const sa = JSON.parse(raw);
  const site = process.env.GSC_SITE_URL || "sc-domain:prismaweb.fr";
  const token = await accessToken(sa);

  const query = async (body) => {
    const res = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`,
      {
        method: "POST",
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: JSON.stringify(body),
      },
    );
    if (!res.ok) throw new Error(`GSC : HTTP ${res.status} ${await res.text()}`);
    return (await res.json()).rows ?? [];
  };

  const cur = { startDate: isoDay(daysAgo(9)), endDate: isoDay(daysAgo(3)) };
  const prev = { startDate: isoDay(daysAgo(16)), endDate: isoDay(daysAgo(10)) };
  const empty = { clicks: 0, impressions: 0, ctr: 0, position: 0 };

  const [[curTotals = empty], [prevTotals = empty], queries, pages] = await Promise.all([
    query(cur),
    query(prev),
    query({ ...cur, dimensions: ["query"], rowLimit: 250 }),
    query({ ...cur, dimensions: ["page"], rowLimit: 5 }),
  ]);

  // « Quick wins » : requêtes en positions 8 à 20 (fin page 1 / page 2) qui
  // ont déjà des impressions — un petit effort peut les faire monter.
  const opportunities = queries
    .filter((r) => r.position >= 8 && r.position <= 20 && r.impressions >= 5)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 5)
    .map((r) => ({ query: r.keys[0], position: r.position, impressions: r.impressions, clicks: r.clicks }));

  return {
    period: cur,
    current: curTotals,
    previous: prevTotals,
    opportunities,
    topPages: pages.map((r) => ({ page: r.keys[0], clicks: r.clicks, impressions: r.impressions })),
  };
}
