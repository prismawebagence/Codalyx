# Journal du Sous-Directeur SEO/GEO

Mémoire de l'équipe d'agents : le Sous-Directeur met à jour le tableau et
ajoute une entrée **en haut** de l'historique à chaque passage.

## Dernier passage par agent

| Agent | Dernier passage | Mode | Prochain passage conseillé |
|---|---|---|---|
| seo-analyste | 2026-12-21 | rotation | prochain lundi |
| seo-mots-cles | 2026-12-17 | rotation | dans 2 à 4 semaines |
| seo-veille-concurrents | — | — | 1er lundi du mois |
| seo-technique | 2026-12-17 | rotation | après choix du domaine par le propriétaire |
| seo-performance | — | — | 1er lundi du mois |
| seo-donnees-structurees | — | — | 1er lundi du mois |
| seo-on-page | — | — | 1er lundi du mois |
| seo-sxo-conversion | — | — | 1er lundi du mois |
| seo-redacteur | 2026-12-21 | rotation | prochain lundi (sujet : site internet pour architecte) |
| seo-optimiseur-contenu | — | — | 1er lundi du mois |
| seo-pages-locales | — | — | 1er lundi du mois |
| seo-local-gbp | 2026-12-21 | action (post) | dans 2 semaines (post Google) |
| seo-avis-reputation | 2026-12-21 | action | après le premier client / 1er lundi du mois |
| seo-citations-nap | — | — | 1er lundi du mois |
| seo-netlinking | — | — | 1er lundi du mois |
| geo-visibilite-ia | — | — | 1er lundi du mois |
| geo-entite-marque | 2026-12-21 | action | quand les profils LinkedIn existent (sameAs) |

## Historique

<!-- Le Sous-Directeur ajoute ici, en haut, une entrée par passage :
### AAAA-MM-JJ — semaine NN — <rotation|audit complet>
- Agents : …
- Décisions / priorités : …
- PR : … · Mission : …
- Indicateurs clés : …
-->

### 2026-12-21 — semaine 52 — rotation
- Agents : seo-analyste, seo-redacteur, seo-local-gbp, seo-avis-reputation, geo-entite-marque.
- Décisions / priorités : article « devis de site internet » en PR séparée (#6) ; page À propos : identité complète + désambiguïsation (signal « prisma strasbourg ») ; post Google = article prix ; première demande d'avis seulement auprès de vraies collaborations passées (aucun client signé). Pas de quick win Search Console (aucune requête en position 8-20). Transmis aux prochains passages : seo-donnees-structurees (`Person` fondateur avec @id/sameAs, auteur BlogPosting) et geo-visibilite-ia (ligne d'identité de llms.txt). 2 avertissements `readingMinutes` sur d'anciens articles non corrigés (hors périmètre article).
- Limites : prismaweb.fr et PageSpeed inaccessibles (pas de mesure live) ; Windsor limité à 30 jours (comparaison 14 j / 14 j) ; GA4 sans donnée (aucune balise).
- PR : article/devis-site-internet-strasbourg (#6) · seo/2026-12-21 · Mission : Issue GitHub `mission-seo`
- Indicateurs clés (Windsor, 7–20/12 vs 23/11–6/12) : Search Console 0 clic / ~108 imp vs 1 clic / ~106 imp ; « devis développeur web strasbourg » 20 imp pos 62 ; « site vitrine strasbourg » 16 imp pos 44 ; fiche Google 11 imp vs 43, 0 clic/appel/avis ; GA4 0 ligne ; blog 4 articles (si #6 mergée).

### 2026-12-17 — semaine 51 — rotation
- Agents : seo-analyste, seo-mots-cles, seo-local-gbp (audit), seo-redacteur, seo-technique.
- Décisions / priorités : article « prix site internet strasbourg » en PR séparée ; calendrier éditorial réordonné (devis, architecte, ostéopathe…) ; PrestaShop écarté pour l'instant (6 impressions, pas d'offre ni de démo) ; correctifs techniques sans risque (404 en français, sitemap sans dates fictives, accessibilité /contact). Le choix apex/www n'est PAS fait dans le code : décision propriétaire dans Vercel.
- Limites : prismaweb.fr et PageSpeed inaccessibles depuis la session (proxy 403 / 429), donc aucune mesure live ; Windsor limité à 30 jours d'historique (pas de comparaison) ; GA4 sans donnée (aucune balise dans le code).
- PR : article/prix-site-internet-strasbourg-2026 (#3) · seo/2026-12-17 · Mission : content/seo/missions/2026-12-17.md
- Indicateurs clés (base de départ, Windsor 19/11–16/12) : Search Console 1 clic / ~270 impressions, accueil en position 7,7 ; fiche Google ~60 impressions, 0 clic, 0 appel, 0 avis ; GA4 0 ligne ; blog 3 articles (si #3 mergée) ; Lighthouse /contact accessibilité 89 → 96 en local.

