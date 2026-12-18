import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://prismaweb.fr";

  const articles: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified ?? post.datePublished),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/offres`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/offres/vitrine`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/offres/sur-mesure`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/realisations`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/a-propos`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...articles,
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/mentions-legales`, changeFrequency: "yearly", priority: 0.3 },
    // /cgv volontairement absent : page en noindex (un sitemap ne liste que
    // des pages à indexer, sinon Search Console remonte une incohérence).
    { url: `${baseUrl}/politique-confidentialite`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
