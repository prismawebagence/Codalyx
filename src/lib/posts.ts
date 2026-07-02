// Source unique des articles de blog. Chaque article alimente à la fois la
// liste /blog, la page /blog/[slug], le sitemap et les schémas JSON-LD
// (BlogPosting + FAQPage). Le contenu est modélisé en blocs typés pour un
// rendu maîtrisé (voir components/blog/PostContent.tsx).

export type PostImage = {
  src: string;
  alt: string;
  /** Crédit photo affiché en légende, ex. "Prénom Nom / Pexels". */
  credit?: string;
};

export type PostBlock =
  | { type: "lead"; text: string }
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "steps"; ordered?: boolean; items: { strong: string; text: string }[] }
  | { type: "image"; image: PostImage }
  | { type: "cta"; text: string; label: string; href: string };

export type PostFaq = { question: string; answer: string };

export type Post = {
  slug: string;
  /** H1 affiché sur la page. */
  title: string;
  /** Balise <title> (≤ 60 caractères). */
  metaTitle: string;
  /** Meta description (≤ 160 caractères). */
  description: string;
  /** Résumé affiché dans la liste /blog. */
  excerpt: string;
  category: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  readingMinutes: number;
  cover: PostImage;
  content: PostBlock[];
  faqs: PostFaq[];
};

export const posts: Post[] = [
  {
    slug: "site-web-indispensable-artisan-commercant",
    title:
      "Pourquoi un site professionnel est indispensable pour un artisan ou un commerçant",
    metaTitle: "Pourquoi un artisan a besoin d'un site internet | PrismaWeb",
    description:
      "Bouche-à-oreille, fiche Google, Facebook : suffisent-ils vraiment ? Pourquoi un site web est devenu indispensable pour un artisan ou un commerçant en Alsace.",
    excerpt:
      "Aujourd'hui, votre futur client tape votre nom sur Google avant de vous appeler. Ce qu'il trouve à cet instant décide s'il vous contacte… ou s'il appelle le concurrent d'à côté.",
    category: "Stratégie",
    author: "Enzo Galle",
    datePublished: "2026-07-02",
    readingMinutes: 6,
    cover: {
      src: "/blog/artisan-atelier.webp",
      alt: "Artisan menuisier concentré sur un projet de travail du bois dans son atelier, entouré de ses outils.",
      credit: "Quintin Gellar / Pexels",
    },
    content: [
      {
        type: "lead",
        text: "Un bon bouche-à-oreille a longtemps suffi pour remplir un carnet de commandes ou faire tourner une boutique. Aujourd'hui, ce bouche-à-oreille passe par un écran. Avant de pousser la porte de votre atelier ou de votre magasin, votre futur client fait un geste devenu automatique : il tape votre nom — ou votre métier — sur Google. Ce qu'il trouve à cet instant décide s'il vous contacte… ou s'il appelle le concurrent d'à côté.",
      },
      {
        type: "heading",
        text: "Le réflexe a changé : on cherche avant de se déplacer",
      },
      {
        type: "paragraph",
        text: "« Plombier Strasbourg », « fleuriste Neudorf », « ébéniste sur-mesure Bas-Rhin » : ces recherches se comptent par milliers chaque mois en Alsace. La personne qui les tape a un besoin immédiat et une intention claire. Si vous n'apparaissez nulle part, vous n'existez tout simplement pas pour elle.",
      },
      {
        type: "paragraph",
        text: "Le problème n'est pas la qualité de votre travail. C'est votre **visibilité au moment précis** où quelqu'un est prêt à payer.",
      },
      {
        type: "image",
        image: {
          src: "/blog/recherche-mobile.webp",
          alt: "Cliente consultant son smartphone dans la rue pour trouver un commerce ou un artisan de proximité.",
          credit: "Greta Hoffman / Pexels",
        },
      },
      {
        type: "heading",
        text: "Une page Facebook ou une fiche Google ne suffisent pas",
      },
      {
        type: "paragraph",
        text: "Beaucoup d'artisans et de commerçants pensent être « présents en ligne » parce qu'ils ont une page Facebook et une fiche Google Business Profile. Ce sont d'excellents points de départ — mais ils reposent sur des plateformes que vous ne possédez pas. Leurs règles changent, la portée baisse, et vos informations se noient au milieu des publicités.",
      },
      {
        type: "paragraph",
        text: "Un site professionnel, lui, est **votre territoire**. Vous en maîtrisez le contenu, l'image, les tarifs affichés — et surtout, il travaille pour votre référencement, pas pour celui de Facebook.",
      },
      {
        type: "heading",
        text: "Cinq bénéfices concrets pour un professionnel local",
      },
      {
        type: "steps",
        ordered: true,
        items: [
          {
            strong: "Être trouvé sur Google au bon moment.",
            text: "Un site optimisé pour le SEO local vous positionne sur les recherches de votre zone. C'est la différence entre subir le hasard et capter une demande déjà qualifiée.",
          },
          {
            strong: "Inspirer confiance immédiatement.",
            text: "Photos de vos réalisations, avis clients, présentation de votre parcours : autant de preuves que vous êtes sérieux, avant même le premier échange.",
          },
          {
            strong: "Travailler pour vous 24 h/24.",
            text: "Votre atelier ferme, votre site non. Il répond aux questions et récupère des demandes de devis pendant que vous êtes sur un chantier — ou que vous dormez.",
          },
          {
            strong: "Montrer votre savoir-faire.",
            text: "Une galerie de réalisations vaut mille discours : la vitrine idéale pour un artisan, l'occasion de donner envie de pousser la porte pour un commerçant.",
          },
          {
            strong: "Reprendre la main sur votre image.",
            text: "Vous décidez de ce qu'on voit de vous et gardez le contact direct avec vos clients, sans dépendre uniquement des plateformes.",
          },
        ],
      },
      {
        type: "image",
        image: {
          src: "/blog/commercant-boutique.webp",
          alt: "Commerçant souriant derrière le comptoir de sa boutique, prêt à accueillir ses clients.",
          credit: "Polina Tankilevitch / Pexels",
        },
      },
      {
        type: "heading",
        text: "« Je n'ai ni le temps ni le budget »",
      },
      {
        type: "paragraph",
        text: "C'est l'objection la plus fréquente — et la plus légitime. Deux réponses honnêtes :",
      },
      {
        type: "steps",
        items: [
          {
            strong: "Le temps :",
            text: "ce n'est pas votre métier, et ça ne doit pas le devenir. Un site clé en main se construit sans que vous touchiez une ligne de code. Votre seule contribution : parler de votre activité.",
          },
          {
            strong: "Le budget :",
            text: "un site vitrine n'est pas une dépense de grand groupe. C'est un investissement vite absorbé par quelques clients supplémentaires — une prestation à quelques centaines d'euros peut rapporter des chantiers ou des ventes pendant des années.",
          },
        ],
      },
      {
        type: "heading",
        text: "À quoi ressemble un bon site d'artisan ou de commerçant",
      },
      {
        type: "paragraph",
        text: "Pas besoin d'une usine à gaz. Un site efficace pour un professionnel local tient souvent en quelques pages :",
      },
      {
        type: "bullets",
        items: [
          "une page d'accueil claire qui dit qui vous êtes et ce que vous faites, dès les trois premières secondes ;",
          "vos prestations ou vos produits, avec des tarifs ou des fourchettes transparentes ;",
          "une galerie de réalisations ou de photos de votre boutique ;",
          "des avis clients qui rassurent ;",
          "une page contact simple, avec un bouton d'appel qui fonctionne du premier coup sur mobile.",
        ],
      },
      {
        type: "paragraph",
        text: "Rapide à charger, lisible sur téléphone et pensé pour transformer un visiteur en client : voilà l'essentiel.",
      },
      {
        type: "image",
        image: {
          src: "/blog/site-responsive.webp",
          alt: "Poste de travail avec un ordinateur portable, une tablette et un smartphone affichant un site web responsive.",
          credit: "Negative Space / Pexels",
        },
      },
      {
        type: "heading",
        text: "Par où commencer",
      },
      {
        type: "paragraph",
        text: "Le plus dur est souvent de franchir le pas. La bonne nouvelle, c'est que ça n'a rien de compliqué quand on est bien accompagné. Chez PrismaWeb, on conçoit des sites pour les artisans, commerçants et PME de Strasbourg et d'Alsace, avec des offres transparentes et un déroulé en quatre étapes, sans jargon.",
      },
      {
        type: "cta",
        text: "Envie de voir concrètement ce que ça pourrait donner pour votre activité ? Le premier échange est gratuit et sans engagement.",
        label: "Parlons de votre projet",
        href: "/contact",
      },
    ],
    faqs: [
      {
        question:
          "Un artisan a-t-il vraiment besoin d'un site alors qu'il travaille déjà au bouche-à-oreille ?",
        answer:
          "Oui. Le bouche-à-oreille est précieux, mais aujourd'hui il se prolonge en ligne : la personne à qui l'on vous a recommandé vérifie votre nom sur Google avant d'appeler. Sans site, ce réflexe joue contre vous.",
      },
      {
        question:
          "Quelle différence entre un site et une fiche Google Business Profile ?",
        answer:
          "La fiche Google vous rend visible sur la carte et dans les recherches locales — c'est indispensable. Mais elle est limitée et appartient à Google. Un site complète la fiche : plus de contenu, plus de crédibilité, et un espace que vous contrôlez entièrement.",
      },
      {
        question: "Combien coûte un site pour un commerçant ou un artisan ?",
        answer:
          "Un site vitrine professionnel démarre à quelques centaines d'euros. Chez PrismaWeb, le Pack Vitrine commence à 790 €. Le coût réel se mesure surtout à ce qu'un site vous rapporte en clients supplémentaires.",
      },
      {
        question: "Faut-il des compétences techniques pour avoir un site ?",
        answer:
          "Non. Avec une prestation clé en main, vous n'avez rien à gérer techniquement. Votre rôle se limite à décrire votre activité ; le reste est pris en charge de A à Z.",
      },
    ],
  },
  {
    slug: "seo-local-strasbourg-google",
    title: "SEO local : comment apparaître en premier sur Google à Strasbourg",
    metaTitle: "SEO local : premier sur Google à Strasbourg | PrismaWeb",
    description:
      "Local pack, fiche Google Business Profile, avis, NAP : le guide concret pour faire apparaître votre entreprise en premier sur Google à Strasbourg et en Alsace.",
    excerpt:
      "Quand un client cherche « près de moi », Google met trois entreprises en avant sur la carte. Voici comment devenir l'une d'elles à Strasbourg, étape par étape.",
    category: "SEO",
    author: "Enzo Galle",
    datePublished: "2026-07-02",
    readingMinutes: 7,
    cover: {
      src: "/blog/recherche-locale-mobile.webp",
      alt: "Personne utilisant une application de navigation GPS sur son smartphone pour trouver un commerce à proximité.",
      credit: "Theo Decker / Pexels",
    },
    content: [
      {
        type: "lead",
        text: "« Coiffeur près de moi », « serrurier Strasbourg », « restaurant Petite France »… Des milliers de fois par jour, des habitants de l'agglomération cherchent un professionnel sur Google. À chaque recherche, trois établissements seulement s'affichent en haut, sur la carte. Être l'un d'eux change tout — et ça se travaille.",
      },
      {
        type: "heading",
        text: "Le « local pack » : les 3 résultats qui captent l'attention",
      },
      {
        type: "paragraph",
        text: "Sur une recherche locale, Google affiche d'abord une carte et un bloc de trois établissements : le **local pack**. C'est lui qui récolte l'essentiel des clics et des appels, bien avant les résultats classiques en dessous. Tout l'enjeu du SEO local, c'est d'entrer dans ce trio.",
      },
      {
        type: "paragraph",
        text: "Bonne nouvelle : ici, vous ne concourez pas contre la France entière, mais contre les professionnels de votre zone. Un artisan bien optimisé à Strasbourg peut passer devant des concurrents installés depuis des années mais absents du web.",
      },
      {
        type: "heading",
        text: "Ce que Google regarde pour vous classer",
      },
      {
        type: "paragraph",
        text: "Google résume lui-même son classement local à trois critères :",
      },
      {
        type: "steps",
        ordered: true,
        items: [
          {
            strong: "La pertinence.",
            text: "À quel point votre activité correspond à la recherche. Une fiche et un site clairs, avec les bonnes catégories et les bons mots, aident Google à comprendre ce que vous faites.",
          },
          {
            strong: "La distance.",
            text: "La proximité entre l'internaute et votre adresse ou votre zone d'intervention. Vous ne pouvez pas la changer, mais vous pouvez indiquer précisément votre secteur.",
          },
          {
            strong: "La notoriété.",
            text: "La réputation de votre établissement : avis clients, mentions sur d'autres sites, ancienneté, popularité du site. C'est le levier sur lequel vous avez le plus de marge.",
          },
        ],
      },
      {
        type: "heading",
        text: "Votre fiche Google Business Profile : le levier n°1",
      },
      {
        type: "paragraph",
        text: "Avant même votre site, c'est votre **fiche Google Business Profile** qui vous fait entrer dans le local pack. Une fiche complète et active peut vous faire gagner des places en quelques semaines. Les essentiels :",
      },
      {
        type: "bullets",
        items: [
          "une catégorie principale précise (« Fleuriste » plutôt que « Magasin »), plus des catégories secondaires ;",
          "nom, adresse et téléphone exacts, horaires à jour, zone desservie ;",
          "des photos réelles et régulières de vos réalisations, de votre équipe, de votre boutique ;",
          "vos services et prestations détaillés ;",
          "des posts réguliers (nouveautés, actualités) pour montrer que la fiche est vivante.",
        ],
      },
      {
        type: "image",
        image: {
          src: "/blog/vitrine-commerce-rue.webp",
          alt: "Devanture colorée d'un commerce de proximité avec ses étals installés en pleine rue.",
          credit: "Jonas Horsch / Pexels",
        },
      },
      {
        type: "heading",
        text: "Les avis clients : votre meilleur carburant",
      },
      {
        type: "paragraph",
        text: "Les avis pèsent lourd dans le classement — et dans la décision de vous appeler. Ce qui compte : **le nombre, la régularité et vos réponses**. Quelques réflexes simples :",
      },
      {
        type: "steps",
        items: [
          {
            strong: "Demandez, systématiquement.",
            text: "Un client satisfait laisse rarement un avis spontanément. Un message ou un QR code en fin de prestation suffit souvent.",
          },
          {
            strong: "Répondez à tous les avis.",
            text: "Positifs comme négatifs. Une réponse posée à un avis mitigé rassure plus qu'un mur de cinq étoiles sans aucune réaction.",
          },
          {
            strong: "Restez régulier.",
            text: "Cinq avis récents valent mieux que vingt avis d'il y a trois ans. La fraîcheur compte.",
          },
        ],
      },
      {
        type: "image",
        image: {
          src: "/blog/avis-clients-etoiles.webp",
          alt: "Écran affichant une note de cinq étoiles, symbole des avis clients positifs.",
          credit: "Towfiqu barbhuiya / Pexels",
        },
      },
      {
        type: "heading",
        text: "Cohérence des informations (NAP) et citations",
      },
      {
        type: "paragraph",
        text: "**NAP**, pour Nom, Adresse, Téléphone. Ces trois informations doivent être **strictement identiques** partout où votre entreprise apparaît : site, fiche Google, annuaires, réseaux sociaux, Pages Jaunes… La moindre incohérence — un ancien numéro, une adresse abrégée différemment — brouille Google et vous fait perdre en crédibilité. Une base propre et cohérente renforce votre notoriété locale.",
      },
      {
        type: "heading",
        text: "Votre site aussi joue : le SEO local on-page",
      },
      {
        type: "paragraph",
        text: "La fiche ne fait pas tout. Votre site envoie des signaux que Google croise avec elle :",
      },
      {
        type: "bullets",
        items: [
          "la ville et la région dans les titres, les balises et les textes — naturellement, sans bourrage ;",
          "des données structurées **LocalBusiness** qui décrivent votre activité, votre zone et vos horaires ;",
          "une page ou une section par prestation ou par secteur d'intervention ;",
          "un site rapide et impeccable sur mobile, où se font la plupart des recherches locales ;",
          "du contenu qui répond aux questions locales — un blog y aide beaucoup.",
        ],
      },
      {
        type: "paragraph",
        text: "Ces fondations techniques sont intégrées d'office dans les sites que nous construisons. Si vous vous demandez encore si un site vaut le coup, on l'explique ici : [pourquoi un site est indispensable pour un artisan ou un commerçant](/blog/site-web-indispensable-artisan-commercant).",
      },
      {
        type: "image",
        image: {
          src: "/blog/seo-analyse-ordinateur.webp",
          alt: "Ordinateur portable affichant des courbes de statistiques et de performance sur un bureau.",
          credit: "Joshua Mayo / Pexels",
        },
      },
      {
        type: "heading",
        text: "Par où commencer, concrètement",
      },
      {
        type: "paragraph",
        text: "Dans l'ordre : revendiquez et complétez à fond votre fiche Google Business Profile, lancez une routine d'avis clients, vérifiez la cohérence de vos informations partout, puis appuyez le tout sur un site optimisé pour le local. Chaque brique renforce les autres.",
      },
      {
        type: "cta",
        text: "Envie d'un site pensé dès le départ pour vous faire remonter sur Google à Strasbourg ? Voyons ensemble votre projet — le premier échange est gratuit et sans engagement.",
        label: "Discuter de mon référencement local",
        href: "/contact",
      },
    ],
    faqs: [
      {
        question: "Combien de temps faut-il pour voir des résultats en SEO local ?",
        answer:
          "Une fiche Google Business Profile bien optimisée peut bouger en quelques semaines. Le référencement du site et l'effet des avis se construisent sur quelques mois. Le SEO local est un marathon régulier, pas un sprint.",
      },
      {
        question:
          "Faut-il une adresse physique pour apparaître dans le local pack ?",
        answer:
          "Pas forcément. Les professionnels qui se déplacent (plombier, électricien…) peuvent définir une zone d'intervention sans afficher d'adresse précise. C'est le cas de nombreux artisans à Strasbourg et dans le Bas-Rhin.",
      },
      {
        question: "Les avis Google sont-ils vraiment décisifs ?",
        answer:
          "Oui. Ils influencent à la fois votre classement dans le local pack et la décision du client de vous contacter. Leur nombre, leur fraîcheur et vos réponses comptent autant que la note moyenne.",
      },
      {
        question: "Puis-je faire mon SEO local moi-même ?",
        answer:
          "Les bases — compléter sa fiche, demander des avis — sont à votre portée. La partie technique du site (données structurées, vitesse, pages locales) gagne à être confiée à un professionnel. C'est précisément ce que PrismaWeb intègre dès la création.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export const postSlugs = posts.map((p) => p.slug);
