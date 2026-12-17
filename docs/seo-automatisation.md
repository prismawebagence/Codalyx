# Automatisation SEO de prismaweb.fr

## Ce qui tourne tout seul

| Quoi | Quand | Où | Résultat |
|---|---|---|---|
| **Garde-fou SEO** | à chaque push / Pull Request | `.github/workflows/seo-guard.yml` | ❌ rouge si une page casse (title, meta, H1, JSON-LD, noindex…), si un article est mal formé, ou si Lighthouse détecte un problème SEO bloquant |
| **Rapport hebdo** | lundi 8 h | `.github/workflows/seo-weekly-report.yml` | message WhatsApp : santé technique, PageSpeed mobile, Search Console, état du blog |
| **Article hebdo** | jeudi matin | routine Claude (cloud) + `content/seo/ARTICLE_GUIDE.md` | une Pull Request « Article : … » avec aperçu Vercel |
| **Alerte article** | à l'ouverture de la PR | `.github/workflows/article-notify.yml` | message WhatsApp avec le lien à relire |

**Publier un article** = ouvrir le lien WhatsApp → relire l'aperçu Vercel →
vérifier que « SEO garde-fou » est ✅ → bouton **Merge pull request**.
Vercel met le site à jour en ~1 minute.

**Choisir les prochains sujets** : modifie `content/seo/topics.md` (l'ordre = la priorité).

## L'équipe d'agents SEO/GEO

Un **Sous-Directeur** (`.claude/skills/seo-directeur/SKILL.md`) pilote
17 agents spécialistes (`.claude/agents/`). Chaque lundi après le rapport, il :

1. lance `seo-analyste` (les chiffres de la semaine) ;
2. choisit 3-4 agents (rotation selon les signaux et le journal) — ou, le
   1er lundi du mois, fait passer **toute l'équipe en audit** puis exécute
   les 3 actions les plus utiles ;
3. contrôle leur travail (périmètre, faits, build) ;
4. ouvre les PR à valider (`article/…`, `seo/…`) et une **fiche de mission**
   GitHub (label `mission-seo`) avec tes tâches hors-site et les textes prêts
   à copier → tu reçois les liens sur WhatsApp.

| Pôle | Agents |
|---|---|
| Pilotage & données | seo-analyste · seo-mots-cles · seo-veille-concurrents |
| Technique | seo-technique · seo-performance · seo-donnees-structurees |
| Pages & expérience | seo-on-page · seo-sxo-conversion |
| Contenu | seo-redacteur · seo-optimiseur-contenu · seo-pages-locales |
| Local & hors-site | seo-local-gbp · seo-avis-reputation · seo-citations-nap · seo-netlinking |
| GEO (moteurs IA) | geo-visibilite-ia · geo-entite-marque |

Fichiers qui pilotent l'équipe :
- `content/seo/OBJECTIFS.md` — **tes priorités** (à tenir à jour) ;
- `content/seo/REGLES_AGENTS.md` — ce que les agents ont le droit de faire ou non ;
- `content/seo/journal.md` — la mémoire de l'équipe (mise à jour par le Sous-Directeur).

Lancer à la main dans Claude Code : `/seo-directeur` (ou `/seo-directeur audit`,
ou `/seo-directeur seo-technique geo-visibilite-ia`). Un agent seul :
« utilise l'agent seo-local-gbp ».

Les agents **ne publient, n'envoient et ne mergent jamais rien** : tout passe
par une PR ou une tâche que tu fais toi-même.

## Installation (une seule fois)

### 1. WhatsApp (CallMeBot) — 2 min, obligatoire
1. Ajoute le numéro de CallMeBot à tes contacts et envoie-lui le message
   d'activation indiqué sur https://www.callmebot.com/blog/free-api-whatsapp-messages/
2. Il te répond avec ta clé API.
3. GitHub → dépôt Codalyx → **Settings → Secrets and variables → Actions →
   New repository secret** :
   - `CALLMEBOT_PHONE` = ton numéro au format `+336…`
   - `CALLMEBOT_APIKEY` = la clé reçue

### 2. PageSpeed — 2 min, recommandé
Sans clé, Google refuse souvent les appels (HTTP 429).
1. https://developers.google.com/speed/docs/insights/v5/get-started → « Get a Key ».
2. Secret GitHub `PSI_API_KEY`.

### 3. Google Search Console — 10 min, recommandé
1. https://console.cloud.google.com → nouveau projet → **APIs & Services →
   Enable APIs** → active « Google Search Console API ».
2. **IAM & Admin → Service Accounts → Create** (aucun rôle nécessaire) →
   onglet **Keys → Add key → JSON** : un fichier se télécharge.
3. Search Console → propriété prismaweb.fr → **Paramètres → Utilisateurs et
   autorisations → Ajouter** l'adresse e-mail du compte de service
   (`…@….iam.gserviceaccount.com`), autorisation **Restreinte**.
4. Secret GitHub `GSC_SERVICE_ACCOUNT_JSON` = tout le contenu du fichier JSON.
   Supprime ensuite le fichier de ton ordinateur.
5. Si ta propriété est de type « Préfixe d'URL » (et pas « Domaine »), crée
   une **variable** (pas un secret) `GSC_SITE_URL` = `https://www.prismaweb.fr/`.

### 4. Tester
GitHub → onglet **Actions → SEO rapport hebdo → Run workflow**. Le message
arrive sur WhatsApp ; le rapport détaillé est dans le résumé du workflow.

En local (aperçu sans envoi) : `npm run seo:report`.

## Commandes utiles

- `npm run seo:posts` — valide les articles de `src/lib/posts.ts`
- `npm run seo:site` — audite un site lancé en local (`npm run build && npm run start`)
- `node scripts/seo/check-site.mjs https://prismaweb.fr` — audite la prod
- `npm run seo:report` — rapport hebdo (envoie sur WhatsApp si configuré)
