import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { getPost, postSlugs } from "@/lib/posts";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import PostContent, { PostCover } from "@/components/blog/PostContent";

const SITE_URL = "https://prismaweb.fr";

export function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.metaTitle,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.datePublished,
      authors: [post.author],
      images: [{ url: post.cover.src, alt: post.cover.alt }],
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}${post.cover.src}`,
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    inLanguage: "fr-FR",
    articleSection: post.category,
    author: {
      "@type": "Person",
      name: post.author,
      url: `${SITE_URL}/a-propos`,
    },
    publisher: {
      "@type": "Organization",
      name: "PrismaWeb",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: post.title, url: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="pt-32 pb-24">
        <div className="mx-auto max-w-[720px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#71717A] transition-colors hover:text-[#FF6B2C]"
          >
            <ArrowLeft className="size-4" />
            Tous les articles
          </Link>

          <header className="mt-6">
            <span className="inline-block rounded-full bg-[#FF6B2C]/10 px-3 py-1 text-xs font-medium text-[#FF6B2C]">
              {post.category}
            </span>
            <h1 className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-tight text-[#0A0A0A] md:text-4xl">
              {post.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#71717A]">
              <span>Par {post.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.datePublished}>
                {formatDate(post.datePublished)}
              </time>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" />
                {post.readingMinutes} min de lecture
              </span>
            </div>
          </header>

          <PostCover
            src={post.cover.src}
            alt={post.cover.alt}
            credit={post.cover.credit}
          />

          <PostContent blocks={post.content} />

          {/* FAQ */}
          <section className="mt-16 border-t border-[#E4E4E7] pt-10">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#0A0A0A]">
              Questions fréquentes
            </h2>
            <dl className="mt-6 divide-y divide-[#E4E4E7]">
              {post.faqs.map((faq) => (
                <div key={faq.question} className="py-5">
                  <dt className="font-medium text-[#0A0A0A]">{faq.question}</dt>
                  <dd className="mt-2 leading-relaxed text-[#52525B]">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </article>
    </>
  );
}
