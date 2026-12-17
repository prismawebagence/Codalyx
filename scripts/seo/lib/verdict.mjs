// Le verdict = la toute première ligne du message WhatsApp du lundi.
// C'est elle qui te dit en 1 seconde : « rien à faire », « à surveiller » ou
// « agis cette semaine ».
//
// Données reçues (`s`) :
//   s.onpage.errors / s.onpage.warnings  -> problèmes techniques sur le site (nombres)
//   s.psi        -> [{ label, scores: { performance, seo, accessibility, "best-practices" } }]
//                   (scores sur 100 ; tableau vide si PageSpeed indisponible)
//   s.gsc        -> null si Search Console pas encore branché, sinon
//                   { current: { clicks, impressions, position }, previous: { ...pareil } }
//   s.daysSinceLastPost -> nombre de jours depuis le dernier article publié
//
// Doit retourner { emoji: "🟢" | "🟠" | "🔴", reason: "texte court" }.

export function computeVerdict(s) {
  // TODO(toi) : décide ce qui mérite une alerte rouge, orange ou verte.
  // Exemples de règles possibles (à choisir / ajuster) :
  //   - 🔴 si s.onpage.errors > 0 (une page cassée = urgence)
  //   - 🔴 si les clics chutent de plus de X % vs la semaine d'avant
  //   - 🟠 si un score PageSpeed "performance" passe sous 70
  //   - 🟠 si aucun article depuis plus de 10 jours
  //   - 🟢 sinon
  // Pense à protéger la division quand previous.clicks vaut 0 (site jeune).
  void s;
  return { emoji: "⚪", reason: "verdict pas encore défini (scripts/seo/lib/verdict.mjs)" };
}
