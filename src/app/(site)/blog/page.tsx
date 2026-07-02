import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { OG_IMAGE } from "@/lib/seo";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog | Conseils web & SEO local pour entreprises | PrismaWeb",
  description:
    "Articles et conseils sur la création de site internet, le SEO local et la présence en ligne pour les artisans, commerçants et PME de Strasbourg et d'Alsace.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog — Conseils web & SEO local | PrismaWeb",
    description:
      "Conseils concrets sur la création de site internet et le référencement local pour les entreprises de Strasbourg et d'Alsace.",
    url: "https://prismaweb.fr/blog",
    type: "website",
    images: OG_IMAGE,
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  const sorted = [...posts].sort(
    (a, b) => +new Date(b.datePublished) - +new Date(a.datePublished),
  );

  return (
    <section className="pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#FF6B2C]">
            Blog
          </span>
          <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-[#0A0A0A] md:text-5xl">
            Ressources & conseils
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#52525B]">
            Des articles concrets, sans charabia marketing, pour comprendre le web
            et faire grandir votre activité à Strasbourg et en Alsace.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {sorted.map((post) => (
            <article key={post.slug} className="group flex flex-col">
              <Link
                href={`/blog/${post.slug}`}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_20px_40px_-24px_rgba(0,0,0,0.18)] transition-shadow duration-500 hover:shadow-[0_28px_52px_-20px_rgba(0,0,0,0.24)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={post.cover.src}
                    alt={post.cover.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FF6B2C] shadow-sm">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <time dateTime={post.datePublished}>
                      {formatDate(post.datePublished)}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3" />
                      {post.readingMinutes} min
                    </span>
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-semibold leading-snug text-[#0A0A0A]">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6B2C]">
                    Lire l&apos;article
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
