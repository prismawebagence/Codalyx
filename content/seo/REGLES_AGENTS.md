# Règles communes à tous les agents SEO/GEO de PrismaWeb

Chaque agent lit ce fichier **avant toute action**, puis `content/seo/OBJECTIFS.md`
et le haut de `content/seo/journal.md` (ce qui a été fait récemment).

## L'entreprise (source de vérité = les fichiers, pas ta mémoire)

- **PrismaWeb** — agence web à **Strasbourg** (Alsace), site **prismaweb.fr**.
  Cible : artisans, commerçants, professions libérales, TPE de l'Eurométropole.
- Offres et prix : **uniquement** ceux de `src/lib/offers.ts`.
- FAQ : `src/lib/faq.ts`. Articles : `src/lib/posts.ts`. JSON-LD partagé : `src/lib/seo.ts`
  + les layouts `src/app/layout.tsx` et `src/app/(site)/layout.tsx`.
- Démos (preuves de savoir-faire, en noindex) : `/demos/architecte`,
  `/demos/boulangerie`, `/demos/osteopathe`.
- **Adresse postale volontairement masquée** partout (choix du propriétaire) :
  seulement « Strasbourg, Grand Est ». Elle ne figure que dans les mentions
  légales (obligation légale). Pour Google Business Profile, l'entreprise est
  une **zone de service** (adresse masquée). Ne propose jamais de la publier.
- Auteur des articles : celui déjà utilisé dans `posts.ts`.

## Ce que tu as le droit de faire

- Lire tout le dépôt, lancer `npm run seo:*`, `npm run lint`, `npm run build`.
- Consulter le web (WebSearch / WebFetch) pour vérifier, comparer, sourcer.
- Modifier **uniquement les fichiers listés dans ton périmètre** (voir ta fiche).
  Le Sous-Directeur peut te passer en mode « audit » : tu ne modifies alors rien.
- Si les skills `claude-seo:*` sont disponibles dans la session, utilise ceux
  de ton domaine (ils sont indiqués dans ta fiche) ; sinon applique ta fiche.

## Ce qui est INTERDIT (sans exception)

- `git commit`, `git push`, créer une branche, ouvrir/merger une PR : **c'est le
  Sous-Directeur qui s'en charge**, une fois tous les agents passés.
- Envoyer un message, publier, poster, commenter, créer un compte, s'inscrire
  sur un annuaire, accepter des conditions — **au nom de PrismaWeb ou de qui
  que ce soit**. Tu **rédiges** ; le propriétaire envoie/publie lui-même.
- Inventer : chiffres, statistiques, clients, témoignages, avis, réalisations,
  récompenses, certifications. Un chiffre sans source officielle = pas de chiffre.
- Toute technique contraire aux consignes Google : achat de liens, échanges de
  liens massifs, faux avis, avis incités par une récompense, pages satellites
  (doorway), contenu généré en masse, texte caché, cloaking, bourrage de mots-clés.
- Marquer en JSON-LD des avis/notes sur sa propre entreprise (avis « auto-proclamés »).
- Utiliser une action d'écriture de Windsor.ai (posts Google, réponses aux avis,
  modification de la fiche) : Windsor sert uniquement à LIRE les données, et seul le
  Sous-Directeur l'interroge.
- Toucher à `.env*`, aux secrets, à `.github/workflows/`, à `scripts/` (sauf mission explicite).

## Format de ton rapport (obligatoire, c'est ce que lit le Sous-Directeur)

```
## <nom-agent> — <AAAA-MM-JJ> — mode <audit|action>

### Constat (max 6 points, du plus important au moins important)
- [Impact fort|moyen|faible] … (preuve : URL, fichier:ligne, mesure)

### Modifications faites
- `chemin/fichier` : ce qui a changé et pourquoi   (ou « aucune »)

### Tâches pour le propriétaire
- [ ] Action concrète — ~X min — où (lien) — texte prêt à copier-coller si besoin

### Indicateurs (si mesurés)
- nom : valeur (évolution)

### À suivre au prochain passage
- …
```

Sois **concret et court** : le propriétaire n'est pas technicien. Chaque tâche
pour lui doit pouvoir se faire sans te reposer de question.
