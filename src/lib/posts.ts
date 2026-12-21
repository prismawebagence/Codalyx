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
    slug: "devis-site-internet-strasbourg",
    title: "Devis de site internet à Strasbourg : que vérifier avant de signer ?",
    metaTitle: "Devis site internet à Strasbourg : à vérifier | PrismaWeb",
    description:
      "Devis site internet à Strasbourg : ce qu'il doit préciser, les points à vérifier avant de signer et les questions à poser à un développeur web ou une agence.",
    excerpt:
      "Un bon devis de site internet dit précisément ce que vous recevez, quand et à quelles conditions. Voici la liste des points à vérifier avant de signer.",
    category: "Budget",
    author: "Enzo Galle",
    datePublished: "2026-12-21",
    readingMinutes: 5,
    cover: {
      src: "/blog/site-responsive.webp",
      alt: "Poste de travail avec un ordinateur portable, une tablette et un smartphone affichant un site web, pour illustrer la préparation d'un devis de site internet.",
      credit: "Negative Space / Pexels",
    },
    content: [
      {
        type: "lead",
        text: "Un bon devis de site internet à Strasbourg décrit par écrit ce que vous recevez, dans quel délai, pour quel prix et à quelles conditions : pages, fonctionnalités, hébergement, nom de domaine, modifications et propriété du site. Si l'un de ces points manque, demandez-le avant de signer. Que vous sollicitiez un développeur web indépendant ou une agence, la méthode de vérification est la même.",
      },
      {
        type: "heading",
        text: "Ce que doit contenir un devis de site internet",
      },
      {
        type: "paragraph",
        text: "Un devis n'est pas qu'un total. C'est la description du projet, ligne par ligne. Il doit au minimum indiquer :",
      },
      {
        type: "bullets",
        items: [
          "le **périmètre** : nombre de pages, fonctionnalités prévues (formulaire, réservation, boutique, blog…) ;",
          "ce qui est **exclu** : textes, photos, traductions, modifications après livraison ;",
          "le **prix** et les modalités de paiement (acompte, solde) ;",
          "le **délai** de livraison, écrit et non oral ;",
          "le nombre de **révisions** incluses pendant la création ;",
          "les **accès** que vous recevez à la livraison.",
        ],
      },
      {
        type: "paragraph",
        text: "Chez PrismaWeb, par exemple, le [Pack Vitrine](/offres/vitrine) affiche son contenu, ses exclusions, son délai et son paiement en deux fois sur la page de l'offre. C'est le niveau de clarté à exiger de n'importe quel prestataire.",
      },
      {
        type: "heading",
        text: "Les 6 points à vérifier avant de signer",
      },
      {
        type: "steps",
        ordered: true,
        items: [
          {
            strong: "Le prix est-il tout compris ?",
            text: "Vérifiez si l'hébergement, la mise en ligne et la configuration du domaine sont inclus ou facturés à part.",
          },
          {
            strong: "À qui appartiennent le site et le nom de domaine ?",
            text: "Vous devez être propriétaire de votre domaine et recevoir les accès complets, pour ne jamais dépendre d'un prestataire.",
          },
          {
            strong: "Que se passe-t-il après la livraison ?",
            text: "Demandez le coût d'une modification (un tarif, une photo, un horaire) et si une maintenance est obligatoire ou facultative.",
          },
          {
            strong: "Quels sont les délais, par écrit ?",
            text: "Un délai précis, avec ce que vous devez fournir de votre côté (textes, photos), évite les projets qui s'éternisent.",
          },
          {
            strong: "Qui fournit les contenus ?",
            text: "Textes, photos et vidéos sont souvent exclus. Si vous ne les avez pas, prévoyez un budget ou du temps.",
          },
          {
            strong: "Le référencement est-il prévu ?",
            text: "Balises, plan du site et soumission à Google sont la base. Méfiez-vous des promesses de « première place » : personne ne peut la garantir.",
          },
        ],
      },
      {
        type: "heading",
        text: "Devis développeur web à Strasbourg : freelance ou agence, les mêmes questions",
      },
      {
        type: "paragraph",
        text: "Un développeur web indépendant et une agence peuvent tous deux livrer un excellent site. Ce qui change, c'est votre interlocuteur et l'organisation, pas ce que vous devez exiger. Dans les deux cas, demandez un devis écrit, comparez le contenu avant le chiffre, et vérifiez que vous aurez les accès à la livraison.",
      },
      {
        type: "paragraph",
        text: "Pour un projet local, un prestataire de Strasbourg ou de l'Eurométropole a un avantage simple : vous pouvez l'appeler, le rencontrer et lui parler de votre quartier, de Neudorf à la Krutenau, de vos clients et de votre concurrence directe.",
      },
      {
        type: "heading",
        text: "Comment comparer deux devis de site internet",
      },
      {
        type: "paragraph",
        text: "Ne comparez pas deux totaux, comparez deux périmètres. Mettez les devis côte à côte et reprenez la même grille :",
      },
      {
        type: "bullets",
        items: [
          "même nombre de pages et mêmes fonctionnalités ?",
          "hébergement, domaine et mises à jour : inclus ou en supplément ?",
          "modifications après livraison : prix et délai de réponse ?",
          "propriété du code, du domaine et des accès ?",
          "engagement de durée sur la maintenance ou l'hébergement ?",
        ],
      },
      {
        type: "paragraph",
        text: "Un devis moins cher qui exclut l'hébergement et les modifications peut revenir plus cher qu'un devis plus complet. Le détail des postes de coût est dans notre guide sur [le prix d'un site internet à Strasbourg](/blog/prix-site-internet-strasbourg-2026).",
      },
      {
        type: "heading",
        text: "Quand le devis est vraiment nécessaire",
      },
      {
        type: "paragraph",
        text: "Pour un site vitrine simple, le prix peut être fixe et public. Dès que votre projet demande une boutique, une réservation en ligne, un espace client ou un blog, un devis personnalisé devient indispensable, car le périmètre dépend de vos besoins. C'est le principe de l'[Offre Sur-Mesure](/offres/sur-mesure) : on définit le besoin ensemble, puis vous recevez un devis détaillé avant tout engagement. Rien n'est facturé avant votre accord.",
      },
      {
        type: "heading",
        text: "Préparer votre demande pour obtenir un devis précis",
      },
      {
        type: "paragraph",
        text: "Plus votre demande est claire, plus le devis sera juste. Avant d'écrire, préparez quelques lignes sur :",
      },
      {
        type: "bullets",
        items: [
          "votre activité et votre zone d'intervention ;",
          "l'objectif du site : être trouvé sur Google, recevoir des appels, vendre, prendre des rendez-vous ;",
          "les pages et fonctionnalités souhaitées ;",
          "les contenus que vous avez déjà (logo, photos, textes) ;",
          "un ou deux sites que vous aimez, et votre échéance éventuelle.",
        ],
      },
      {
        type: "paragraph",
        text: "Si vous hésitez encore sur l'intérêt d'avoir un site, lisez d'abord [pourquoi un site est indispensable pour un artisan ou un commerçant](/blog/site-web-indispensable-artisan-commercant).",
      },
      {
        type: "cta",
        text: "Décrivez votre projet en quelques lignes : vous recevez une réponse claire, et un devis détaillé si votre besoin sort du cadre du pack. Sans engagement.",
        label: "Demander mon devis",
        href: "/contact",
      },
    ],
    faqs: [
      {
        question: "Que doit contenir un devis de site internet ?",
        answer:
          "Il doit préciser le périmètre (pages et fonctionnalités), les exclusions, le prix, les modalités de paiement, le délai, le nombre de révisions et les accès remis à la livraison. Un devis sans ces éléments est incomplet.",
      },
      {
        question: "Un devis de site internet est-il gratuit ?",
        answer:
          "Chez PrismaWeb, oui : la réponse à votre demande est gratuite et sans engagement, et rien n'est facturé avant votre accord sur le devis.",
      },
      {
        question: "Comment comparer deux devis de site internet ?",
        answer:
          "Comparez les périmètres avant les prix : pages, fonctionnalités, hébergement, domaine, modifications après livraison et propriété du site. Deux totaux ne sont comparables que si le contenu est le même.",
      },
      {
        question: "Faut-il un devis pour un site vitrine ?",
        answer:
          "Pas forcément : un site vitrine simple peut avoir un prix fixe affiché, comme le Pack Vitrine à 790 €. Un devis est nécessaire dès qu'il y a boutique, réservation, espace client ou blog.",
      },
    ],
  },
  {
    slug: "prix-site-internet-strasbourg-2026",
    title: "Combien coûte un site internet à Strasbourg en 2026 ?",
    metaTitle: "Prix d'un site internet à Strasbourg en 2026 | PrismaWeb",
    description:
      "Prix site internet Strasbourg : 790 € pour le Pack Vitrine, devis pour le sur-mesure. Les postes de coût d'un site pour artisan ou TPE, expliqués simplement.",
    excerpt:
      "Chez PrismaWeb, un site professionnel démarre à 790 € avec le Pack Vitrine, et le sur-mesure se chiffre sur devis. Voici ce qui fait réellement varier le prix.",
    category: "Budget",
    author: "Enzo Galle",
    datePublished: "2026-12-17",
    readingMinutes: 5,
    cover: {
      src: "/blog/seo-analyse-ordinateur.webp",
      alt: "Ordinateur portable affichant des courbes de statistiques sur un bureau, pour illustrer le budget d'un site internet.",
      credit: "Joshua Mayo / Pexels",
    },
    content: [
      {
        type: "lead",
        text: "Le prix d'un site internet à Strasbourg dépend d'abord de ce que le site doit faire. Chez PrismaWeb, un site professionnel pour artisan, commerçant ou TPE démarre à 790 € avec le Pack Vitrine, livré en 5 à 7 jours ouvrés. Dès que le projet demande une boutique, une réservation ou un espace client, il passe en sur-mesure et se chiffre sur devis.",
      },
      {
        type: "heading",
        text: "Le prix d'un site internet : la réponse courte",
      },
      {
        type: "paragraph",
        text: "Il n'existe pas un prix unique, mais deux situations bien distinctes. Voici les tarifs de PrismaWeb, sans option cachée :",
      },
      {
        type: "bullets",
        items: [
          "**Pack Vitrine : 790 €**, de 3 à 5 pages, livré en 5 à 7 jours ouvrés, paiement en deux fois (50 % à la signature, 50 % à la livraison) ;",
          "**Offre Sur-Mesure : sur devis**, avec un périmètre défini ensemble avant tout engagement ;",
          "**Maintenance & Sérénité : 99 € par mois**, entièrement optionnelle et sans engagement.",
        ],
      },
      {
        type: "paragraph",
        text: "Le [Pack Vitrine](/offres/vitrine) répond à la plupart des besoins d'un indépendant qui veut exister sur Google : présenter son activité, ses services et être joignable facilement.",
      },
      {
        type: "heading",
        text: "Ce qui est compris dans le prix du Pack Vitrine",
      },
      {
        type: "paragraph",
        text: "Pour comparer des devis, regardez toujours le contenu et pas seulement le chiffre. Dans les 790 € du Pack Vitrine, vous avez :",
      },
      {
        type: "bullets",
        items: [
          "un site responsive, lisible sur mobile, tablette et ordinateur ;",
          "3 à 5 pages : Accueil, Services, À propos, Contact, plus une page au choix ;",
          "un formulaire de contact qui vous envoie les demandes par email ;",
          "le SEO de base : balises, meta description, sitemap et soumission à Google ;",
          "l'hébergement sur Vercel, inclus à vie ;",
          "la configuration de votre nom de domaine, si vous en avez un ;",
          "2 révisions pendant le développement, puis la livraison avec tous les accès (Vercel et GitHub).",
        ],
      },
      {
        type: "heading",
        text: "Les postes de coût d'un site, un par un",
      },
      {
        type: "paragraph",
        text: "Un budget de site internet se compose de plusieurs postes. Les connaître évite les mauvaises surprises :",
      },
      {
        type: "steps",
        ordered: true,
        items: [
          {
            strong: "La création du site.",
            text: "C'est le poste principal : design, intégration, mise en ligne. Il est forfaitaire pour le Pack Vitrine et chiffré sur devis pour le sur-mesure.",
          },
          {
            strong: "L'hébergement.",
            text: "Chez PrismaWeb, il est inclus dans le prix de création, sur Vercel, sans abonnement séparé à prévoir.",
          },
          {
            strong: "Le nom de domaine.",
            text: "Votre adresse en .fr ou .com se renouvelle chaque année, pour environ 10 à 15 € par an. Il reste à votre charge et vous appartient.",
          },
          {
            strong: "Les textes, photos et vidéos.",
            text: "Ils ne sont pas créés dans le Pack Vitrine. Vous fournissez vos contenus, ou vous prévoyez un budget à part pour les faire réaliser.",
          },
          {
            strong: "Les modifications après livraison.",
            text: "Un tarif, un horaire, une photo à changer : c'est soit la maintenance, soit du temps facturé 65 € de l'heure hors forfait.",
          },
        ],
      },
      {
        type: "heading",
        text: "Ce qui fait passer un projet du pack au sur-mesure",
      },
      {
        type: "paragraph",
        text: "Le Pack Vitrine exclut volontairement certaines fonctionnalités : la réservation ou prise de rendez-vous en ligne, le blog, l'espace client ou membre, la boutique en ligne et le paiement. Si vous en avez besoin, c'est l'[Offre Sur-Mesure](/offres/sur-mesure) qu'il vous faut.",
      },
      {
        type: "paragraph",
        text: "Dans ce cas, on décrit ensemble votre besoin, puis vous recevez un devis détaillé avant tout engagement. Rien n'est facturé avant votre accord. Un restaurateur de la Krutenau qui veut des réservations en ligne ou un commerçant de Neudorf qui veut vendre en ligne relèvent donc du devis, pas du pack.",
      },
      {
        type: "heading",
        text: "La maintenance : utile, mais jamais obligatoire",
      },
      {
        type: "paragraph",
        text: "La Maintenance & Sérénité coûte 99 € par mois, sans engagement, résiliable par email avec 30 jours de préavis. Elle comprend jusqu'à 1 h de modifications par mois, la surveillance du site 24 h/24, les corrections de bugs, les mises à jour de sécurité, la gestion du domaine et un rapport mensuel.",
      },
      {
        type: "paragraph",
        text: "Si vous préférez ne rien prendre, vous restez propriétaire de votre site et pouvez faire appel à nous ponctuellement, à 65 € de l'heure hors forfait, avec accord préalable.",
      },
      {
        type: "heading",
        text: "Comment bien comparer les devis d'un site internet",
      },
      {
        type: "paragraph",
        text: "Pour comparer deux propositions à Strasbourg ou ailleurs, posez les mêmes questions à chaque prestataire :",
      },
      {
        type: "bullets",
        items: [
          "le prix annoncé est-il tout compris, ou l'hébergement et les mises à jour s'ajoutent-ils ?",
          "le nom de domaine et le code source vous appartiennent-ils ?",
          "quels sont les délais de livraison, par écrit ?",
          "que coûte une modification après la mise en ligne ?",
          "la maintenance est-elle obligatoire, ou avec engagement ?",
        ],
      },
      {
        type: "paragraph",
        text: "Pour savoir si un site vaut le coup avant de budgéter, lisez [pourquoi un site est indispensable pour un artisan ou un commerçant](/blog/site-web-indispensable-artisan-commercant). Pour être trouvé ensuite par vos clients, consultez notre guide du [SEO local à Strasbourg](/blog/seo-local-strasbourg-google).",
      },
      {
        type: "cta",
        text: "Vous voulez savoir si votre projet relève du Pack Vitrine ou du sur-mesure ? Décrivez-le en quelques lignes : la réponse est gratuite et sans engagement.",
        label: "Demander mon devis",
        href: "/contact",
      },
    ],
    faqs: [
      {
        question: "Quel est le prix d'un site internet pour un artisan à Strasbourg ?",
        answer:
          "Chez PrismaWeb, le Pack Vitrine coûte 790 € pour un site de 3 à 5 pages livré en 5 à 7 jours ouvrés. Si votre projet demande des fonctionnalités avancées, le tarif est établi sur devis.",
      },
      {
        question: "L'hébergement est-il compris dans le prix ?",
        answer:
          "Oui. L'hébergement sur Vercel est inclus à vie dans le prix de création. Seul le nom de domaine, d'environ 10 à 15 € par an, reste à votre charge.",
      },
      {
        question: "La maintenance est-elle obligatoire ?",
        answer:
          "Non. La Maintenance & Sérénité (99 € par mois) est optionnelle, sans engagement, et résiliable avec 30 jours de préavis par email. Sans elle, les modifications sont facturées 65 € de l'heure.",
      },
      {
        question: "Combien coûte un site avec boutique ou réservation en ligne ?",
        answer:
          "Ces fonctionnalités sortent du Pack Vitrine et relèvent de l'Offre Sur-Mesure. Le prix dépend du périmètre : vous recevez un devis détaillé avant tout engagement.",
      },
    ],
  },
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
          "Un site vitrine professionnel démarre à quelques centaines d'euros. Chez PrismaWeb, le Pack Vitrine commence à 790 €. Le détail des postes de coût est dans notre guide : [combien coûte un site internet à Strasbourg](/blog/prix-site-internet-strasbourg-2026).",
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
