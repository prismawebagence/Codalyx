import type { Metadata } from "next";
import OfferDetail from "@/components/sections/OfferDetail";
import { buildOfferJsonLd, getOffer } from "@/lib/offers";
import { OG_IMAGE, buildBreadcrumbJsonLd } from "@/lib/seo";

const offer = getOffer("sur-mesure")!;

export const metadata: Metadata = {
  title: "Site internet sur-mesure à Strasbourg | PrismaWeb",
  description:
    "Un projet web spécifique — e-commerce, réservation, espace membre, blog ? On définit ensemble le périmètre et le devis. Sur-mesure, sans surprise, à Strasbourg.",
  alternates: { canonical: "/offres/sur-mesure" },
  openGraph: {
    title: "Site internet sur-mesure à Strasbourg | PrismaWeb",
    description:
      "Boutique en ligne, réservation avancée, espace membre… On construit votre site autour de votre besoin. Devis clair avant tout engagement.",
    url: "https://prismaweb.fr/offres/sur-mesure",
    type: "website",
    images: OG_IMAGE,
  },
};

const jsonLd = buildOfferJsonLd(offer);
const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Accueil", url: "/" },
  { name: "Offres", url: "/offres" },
  { name: offer.name, url: offer.href },
]);

export default function SurMesurePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <OfferDetail offer={offer} />
    </>
  );
}
