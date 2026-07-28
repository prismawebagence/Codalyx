// Source unique des questions/réponses : alimente à la fois l'affichage
// (composant FAQ) et le schéma JSON-LD FAQPage (pages Accueil et Offres).
// Garder l'UI et le schéma synchronisés évite tout écart pénalisé par Google.

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "Combien de temps faut-il pour créer mon site ?",
    answer:
      "Le Pack Vitrine est livré en 5 à 7 jours ouvrés. Pour un projet sur-mesure, le délai dépend du périmètre et est précisé dans le devis. Ces délais incluent les phases de maquette, validation et développement.",
  },
  {
    question: "Est-ce que je suis propriétaire de mon site ?",
    answer:
      "Oui, à 100 %. Le code source, le contenu et le nom de domaine vous appartiennent. Si vous décidez de partir, nous vous transférons l’intégralité de vos fichiers.",
  },
  {
    question: "La maintenance est-elle obligatoire ?",
    answer:
      "Non. La Maintenance & Sérénité (99 €/mois), commune à toutes les offres, est optionnelle, sans engagement, résiliable avec un préavis de 30 jours par email.",
  },
  {
    question: "Combien coûte une modification après livraison ?",
    answer:
      "Comptez 65 €/h hors forfait pour toute modification après livraison (nouveau texte, image, section), ou souscrivez une maintenance qui inclut un quota mensuel de modifications. Si votre projet sur-mesure intègre un espace de gestion de contenu, vous pouvez modifier vos textes et images vous-même.",
  },
  {
    question: "L’hébergement est-il inclus ?",
    answer:
      "Oui, l’hébergement Vercel est inclus à vie dans le prix de création. Le nom de domaine (~10–15 €/an) reste à la charge du client.",
  },
  {
    question: "Le site sera-t-il bien référencé sur Google ?",
    answer:
      "Chaque site applique les bonnes pratiques SEO : structure technique optimisée, vitesse, balises méta, données structurées. Sur un projet sur-mesure, on peut aller plus loin : SEO avancé, rapport de mots-clés et blog optimisé selon vos objectifs.",
  },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};
