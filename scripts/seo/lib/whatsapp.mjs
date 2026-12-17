// Envoi WhatsApp vers TON propre numéro via CallMeBot (gratuit).
// Activation (une seule fois) : https://www.callmebot.com/blog/free-api-whatsapp-messages/
//   CALLMEBOT_PHONE   ton numéro au format international, ex. +33612345678
//   CALLMEBOT_APIKEY  la clé reçue du bot
// Sans ces variables, le message est seulement affiché (mode test).

// CallMeBot passe le texte dans l'URL : on reste sous une taille raisonnable.
const MAX_CHARS = 1500;

export async function sendWhatsApp(text) {
  const phone = process.env.CALLMEBOT_PHONE;
  const apikey = process.env.CALLMEBOT_APIKEY;
  const body = text.length > MAX_CHARS ? text.slice(0, MAX_CHARS - 20) + "\n…(tronqué)" : text;

  if (!phone || !apikey) {
    console.log("— WhatsApp non configuré : message non envoyé (aperçu ci-dessous) —\n");
    console.log(body);
    return false;
  }

  const params = new URLSearchParams({ phone, text: body, apikey });
  const res = await fetch(`https://api.callmebot.com/whatsapp.php?${params}`);
  const answer = await res.text();
  if (!res.ok || /error|invalid/i.test(answer.slice(0, 500))) {
    throw new Error(`CallMeBot : HTTP ${res.status} — ${answer.replace(/<[^>]+>/g, " ").slice(0, 200)}`);
  }
  console.log("✅ Message WhatsApp envoyé.");
  return true;
}
