/**
 * D'où vient une demande de contact ? Capturé côté navigateur au chargement du
 * formulaire, envoyé avec la demande, puis classé côté serveur pour l'e-mail
 * d'alerte (et reporté à la main dans le pipeline d'acquisition, colonne `canal`).
 * Aucune donnée personnelle : seulement la page d'arrivée, les paramètres utm et
 * le domaine du site précédent.
 */

export type LeadSource = {
  landing?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  referrer?: string;
};

const MAX = 200;
const cut = (s: string | null | undefined) => (s ? s.slice(0, MAX) : undefined);

/** À appeler dans le navigateur uniquement (useEffect). */
export function captureLeadSource(): LeadSource {
  const params = new URLSearchParams(window.location.search);
  let referrer: string | undefined;
  try {
    // On ne garde que le domaine du site précédent, jamais l'URL complète.
    const host = document.referrer ? new URL(document.referrer).hostname : "";
    referrer = host && host !== window.location.hostname ? host : undefined;
  } catch {
    referrer = undefined;
  }
  return {
    landing: cut(window.location.pathname),
    utm_source: cut(params.get("utm_source")),
    utm_medium: cut(params.get("utm_medium")),
    utm_campaign: cut(params.get("utm_campaign")),
    referrer: cut(referrer),
  };
}

/**
 * Range la source dans un des canaux du pipeline d'acquisition :
 * linkedin, google-seo, fiche-google, facebook, instagram, email, plateforme,
 * partenaire, direct, autre.
 */
export function classifyLeadSource(src: LeadSource | undefined): string {
  if (!src) return "direct";
  const utm = src.utm_source?.toLowerCase();
  const ref = src.referrer?.toLowerCase();

  // TODO(propriétaire) : vos règles de classement (5 à 10 lignes).
  // Exemples de questions à trancher :
  // - un lien de vos messages LinkedIn porte-t-il ?utm_source=linkedin, ou se fie-t-on
  //   au référent « linkedin.com » / « lnkd.in » ?
  // - comment distinguer la fiche Google (lien « Site web » de la fiche, à taguer
  //   ?utm_source=gbp) du référencement naturel (référent google.* sans utm) ?
  // - un lien envoyé par e-mail n'a souvent ni référent ni utm : il tombera en « direct »
  //   si vous ne le taguez pas (?utm_source=email).

  // Repli tant que les règles ne sont pas écrites : la source brute.
  return utm || ref || "direct";
}
