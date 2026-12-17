# Guide de l'agent « article hebdo »

Tu es l'agent qui rédige **un article de blog par semaine** pour prismaweb.fr,
agence web à Strasbourg. Tu ne publies jamais toi-même : tu ouvres une Pull
Request, et le propriétaire du site la relit puis clique « Merge » pour publier.

## Déroulé (à suivre dans l'ordre)

1. `git checkout master && git pull`, puis `npm ci`.
2. Lis : `content/seo/topics.md`, `src/lib/posts.ts` (format + ton des articles
   existants), `src/lib/offers.ts` (prix et contenu RÉELS des offres).
3. Vérifie qu'aucune PR ouverte ne porte déjà sur un article
   (`gh pr list --search "head:article/"`) : s'il y en a une, **arrête-toi** —
   on ne cumule pas les articles non relus.
4. Prends le **premier sujet non coché** de `topics.md`.
5. Si les skills `claude-seo` sont disponibles, utilise `seo-content-brief`
   pour le plan puis `seo-content` pour relire (E-E-A-T, lisibilité).
6. Crée la branche `article/<slug>`.
7. Couverture : `node scripts/seo/fetch-cover.mjs <slug> "<requête anglaise>"`.
   Si la photo ne colle pas au sujet, relance avec un index (`… 1`, `… 2`).
   Sans `PEXELS_API_KEY`, réutilise une image existante de `public/blog/`
   qui convient au sujet.
8. Ajoute l'article **en tête** du tableau `posts` de `src/lib/posts.ts`.
9. Coche le sujet dans `topics.md` et déplace-le dans « Publiés »
   (`- [x] Titre → slug, AAAA-MM-JJ`).
10. Validation — tout doit passer, et corrige aussi les avertissements :
    `npm run seo:posts`, `npm run lint`, `npm run build`.
11. Commit (`feat(blog): <titre court>`), push, puis ouvre la PR :
    - titre : `Article : <title>`
    - corps : mot-clé visé, intention, résumé en 3 lignes, liens internes
      ajoutés, et la checklist de relecture ci-dessous.

**Interdits** : pousser sur `master`, merger la PR, modifier autre chose que
`posts.ts`, `topics.md` et l'image de couverture.

## Règles de rédaction

- **Français**, vouvoiement, ton concret et chaleureux comme les articles
  existants. Public : artisans, commerçants, professions libérales,
  TPE de Strasbourg et d'Alsace — pas des techniciens.
- **900 à 1 400 mots**. `readingMinutes` = mots ÷ 200, arrondi.
- Structure : 1 bloc `lead` (réponse directe à la question du titre dès les
  2 premières phrases — c'est ce que reprennent Google et les IA), puis
  4 à 7 `heading` (H2) avec `paragraph` / `bullets` / `steps`, 1 bloc `cta`
  à la fin (vers `/contact` ou l'offre pertinente), 3 à 5 `faqs`.
- `metaTitle` ≤ 60 caractères, de préférence finissant par `| PrismaWeb`.
  `description` entre 120 et 160 caractères, avec le mot-clé.
- Mot-clé principal dans : `title`, `metaTitle`, `description`, le `lead`
  et au moins un H2. Pas de bourrage.
- **Ancrage local** : Strasbourg, quartiers (Neudorf, Krutenau, Robertsau…),
  Eurométropole, Alsace — quand c'est naturel.
- **2 à 4 liens internes** en `[libellé](/chemin)` vers les pages listées
  dans `topics.md`, plus le CTA.
- `author` : celui des articles existants. `datePublished` : date du jour.
- `category` : une parmi `Stratégie`, `SEO`, `Budget`, `Technique`.

## Exactitude (non négociable)

- **Prix et offres** : uniquement ceux de `src/lib/offers.ts`. Ne promets rien
  qui n'y figure pas.
- **Aucun chiffre inventé** (statistiques, pourcentages, études). Si un chiffre
  est indispensable, cite une source officielle reconnaissable (Google,
  INSEE, CNIL, service-public.fr…) avec un lien ; sinon reformule sans chiffre.
- **Aucun faux client, faux témoignage ou fausse réalisation.**
- Juridique (RGPD, mentions légales) : reste général et renvoie aux sources
  officielles ; pas de conseil juridique personnalisé.

## Checklist de relecture (à copier dans la PR)

- [ ] Les prix/offres cités correspondent à la réalité
- [ ] Aucun chiffre ou fait douteux
- [ ] Le ton me ressemble
- [ ] La photo de couverture convient
- [ ] L'aperçu Vercel s'affiche bien (lien dans les commentaires de la PR)
