import type { Metadata } from "next";
import NotFound from "./(site)/not-found";

// 404 global (URL qui ne correspond à aucune route) : sans ce fichier, Next
// affiche sa page par défaut en anglais, sans lien vers l'accueil.
export const metadata: Metadata = {
  title: "Page introuvable | PrismaWeb",
  robots: { index: false, follow: true },
};

export default NotFound;
