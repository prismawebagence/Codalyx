export type OfferTier = "vitrine" | "sur-mesure";

export type Offer = {
  tier: OfferTier;
  slug: string;
  name: string;
  price: number;
  priceFormatted: string;
  delay: string;
  payment: string;
  tagline: string;
  description: string;
  ideal: string;
  examples: string;
  pitch: string;
  featured: boolean;
  /** Offre sans prix fixe : le tarif est établi sur devis, au cas par cas. */
  custom?: boolean;
  href: string;
  included: string[];
  excluded: string[];
};

export const offers: Offer[] = [
  {
    tier: "vitrine",
    slug: "vitrine",
    name: "Pack Vitrine",
    price: 790,
    priceFormatted: "790",
    delay: "5 à 7 jours ouvrés",
    payment: "50% à la signature (395€) — 50% à la livraison (395€)",
    tagline: "Le site qui vous met sur la carte.",
    description:
      "Un site professionnel opérationnel en moins d’une semaine, à trois fois moins cher qu’une agence.",
    ideal: "Artisan, indépendant, commerçant local qui veut exister sur Google sans complexité.",
    examples: "Coiffeur, plombier, photographe, coach, fleuriste.",
    pitch: "Un site professionnel opérationnel en moins d’une semaine, à 3x moins cher qu’une agence.",
    featured: true,
    href: "/offres/vitrine",
    included: [
      "Site HTML/CSS responsive (mobile, tablette, ordinateur)",
      "3 à 5 pages : Accueil, Services, À propos, Contact + 1 au choix",
      "Formulaire de contact fonctionnel (envoi email)",
      "SEO de base : balises, meta description, sitemap, soumission Google",
      "Hébergement sur Vercel inclus à vie",
      "Configuration du nom de domaine (si fourni par le client)",
      "2 révisions incluses en phase de développement",
      "Livraison avec accès complets (Vercel + GitHub)",
    ],
    excluded: [
      "Système de réservation ou prise de RDV en ligne",
      "Blog ou espace de publication d’articles",
      "Espace client ou espace membre",
      "Boutique en ligne ou paiement",
      "Création de textes, photos ou vidéos",
      "Modifications après livraison (voir Maintenance & Sérénité)",
      "Achat du nom de domaine (≈ 10–15€/an, à la charge du client)",
    ],
  },
  {
    tier: "sur-mesure",
    slug: "sur-mesure",
    name: "Offre Sur-Mesure",
    price: 0,
    priceFormatted: "Sur devis",
    delay: "Selon le projet",
    payment: "Modalités définies dans le devis",
    tagline: "Le site pensé entièrement autour de votre besoin.",
    description:
      "Votre projet sort du cadre d’un pack ? On définit ensemble le périmètre exact, les fonctionnalités et le budget — sur devis, sans surprise.",
    ideal:
      "Entreprise ou projet avec des besoins spécifiques : boutique en ligne, réservation avancée, espace membre, blog, intégrations métier…",
    examples: "Boutique e-commerce, plateforme de réservation, site premium multi-pages, espace client.",
    pitch:
      "Vous décrivez votre projet, je vous propose une solution et un devis clairs. Rien n’est facturé avant votre accord.",
    featured: false,
    custom: true,
    href: "/offres/sur-mesure",
    included: [
      "Cahier des charges défini ensemble, à partir de vos besoins réels",
      "Design et nombre de pages sur-mesure",
      "Fonctionnalités avancées possibles : e-commerce, réservation, espace membre, blog…",
      "Intégrations spécifiques (agenda, paiement, outils métier)",
      "SEO adapté à votre secteur et à votre zone",
      "Hébergement sur Vercel inclus",
      "Devis détaillé et transparent avant tout engagement",
      "Livraison avec accès complets (Vercel + GitHub)",
    ],
    excluded: [
      "Rien par principe : le périmètre exact est défini ensemble dans le devis",
    ],
  },
];

export type Maintenance = {
  slug: string;
  name: string;
  price: number;
  priceFormatted: string;
  target: string;
  description: string;
  included: string[];
  overflow: string;
  why: string;
};

export const maintenances: Maintenance[] = [
  {
    slug: "serenite",
    name: "Maintenance & Sérénité",
    price: 99,
    priceFormatted: "99",
    target: "Pour toutes les offres",
    description: "Optionnelle, sans engagement — résiliation 30 jours par email.",
    included: [
      "Jusqu’à 1h de modifications par mois (textes, images, tarifs, horaires, ajout de section)",
      "Surveillance uptime 24/7 — alerte si le site tombe",
      "Corrections de bugs et anomalies d’affichage",
      "Mises à jour techniques (dépendances, sécurité, Vercel)",
      "Gestion du nom de domaine et des renouvellements",
      "Rapport mensuel d’activité par email",
      "Réponse garantie sous 48h ouvrées",
    ],
    overflow: "Temps supplémentaire au-delà de l’heure incluse : 65 €/h, avec accord préalable.",
    why: "Votre site reste en ligne, à jour et sécurisé sans que vous ayez à y penser. Chaque modification (nouveau tarif, photo, texte, section) est prise en charge dans un forfait mensuel prévisible, avec un temps de réponse garanti.",
  },
];

export function getOffer(slug: string): Offer | undefined {
  return offers.find((o) => o.slug === slug);
}

export function buildOfferJsonLd(offer: Offer) {
  const base = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: offer.name,
    provider: { "@type": "LocalBusiness", name: "PrismaWeb" },
    description: offer.pitch,
  };
  // Une offre sur-mesure n'a pas de prix fixe : on n'expose pas de tarif erroné.
  if (offer.custom) return base;
  return {
    ...base,
    offers: { "@type": "Offer", price: offer.price, priceCurrency: "EUR" },
  } as const;
}

/**
 * Offre d'entrée sans engagement : l'audit gratuit du site actuel (ou de la fiche
 * Google s'il n'y a pas de site). Délai identique à celui promis sur LinkedIn.
 */
export const freeAudit = {
  name: "Audit gratuit",
  cta: "Recevoir mon audit gratuit",
  delay: "72 h",
  summary: "Votre site actuel (ou votre fiche Google) passé au crible : ce qui vous fait perdre des clients, et quoi corriger en priorité.",
  href: "/contact?sujet=audit",
} as const;

/** Délais lisibles, dérivés des offres à prix fixe (les seules avec un délai garanti). */
export const delaysSummary = offers
  .filter((o) => !o.custom)
  .map((o) => `${o.delay} pour le ${o.name}`)
  .join(", ");
