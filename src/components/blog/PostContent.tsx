import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostBlock } from "@/lib/posts";

/**
 * Rend le gras `**ainsi**` et les liens `[libellé](/chemin)` inline, sans
 * dépendance markdown. Les liens internes utilisent next/link.
 */
function renderRich(text: string) {
  const nodes: React.ReactNode[] = [];
  const regex = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      nodes.push(
        <strong key={key++} className="font-semibold text-[#0A0A0A]">
          {match[1]}
        </strong>,
      );
    } else {
      nodes.push(
        <Link
          key={key++}
          href={match[3]}
          className="font-medium text-[#FF6B2C] underline underline-offset-2 transition-colors hover:text-[#E55A1F]"
        >
          {match[2]}
        </Link>,
      );
    }
    last = regex.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function Figure({
  src,
  alt,
  credit,
  priority,
}: {
  src: string;
  alt: string;
  credit?: string;
  priority?: boolean;
}) {
  return (
    <figure className="my-10">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />
      </div>
      {credit && (
        <figcaption className="mt-2 text-right text-xs text-[#A1A1AA]">
          Photo : {credit}
        </figcaption>
      )}
    </figure>
  );
}

export function PostCover({
  src,
  alt,
  credit,
}: {
  src: string;
  alt: string;
  credit?: string;
}) {
  return <Figure src={src} alt={alt} credit={credit} priority />;
}

export default function PostContent({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="mt-2">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "lead":
            return (
              <p
                key={i}
                className="mb-8 text-lg leading-relaxed text-[#3F3F46] md:text-xl"
              >
                {renderRich(block.text)}
              </p>
            );
          case "heading":
            return (
              <h2
                key={i}
                className="mt-12 mb-4 font-heading text-2xl font-semibold tracking-tight text-[#0A0A0A] md:text-3xl"
              >
                {block.text}
              </h2>
            );
          case "paragraph":
            return (
              <p key={i} className="mb-5 leading-relaxed text-[#3F3F46]">
                {renderRich(block.text)}
              </p>
            );
          case "bullets":
            return (
              <ul key={i} className="mb-6 space-y-2.5">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3 leading-relaxed text-[#3F3F46]">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-[#FF6B2C]"
                    />
                    <span>{renderRich(item)}</span>
                  </li>
                ))}
              </ul>
            );
          case "steps":
            return (
              <ul key={i} className="mb-8 space-y-4">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-4">
                    {block.ordered && (
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#FF6B2C]/10 font-mono text-sm font-semibold text-[#FF6B2C]">
                        {j + 1}
                      </span>
                    )}
                    <p className="leading-relaxed text-[#3F3F46]">
                      <strong className="font-semibold text-[#0A0A0A]">
                        {item.strong}
                      </strong>{" "}
                      {renderRich(item.text)}
                    </p>
                  </li>
                ))}
              </ul>
            );
          case "image":
            return (
              <Figure
                key={i}
                src={block.image.src}
                alt={block.image.alt}
                credit={block.image.credit}
              />
            );
          case "cta":
            return (
              <div
                key={i}
                className="my-10 rounded-2xl border border-[#FFD9C2] bg-[#FFF6F0] p-6 sm:p-8"
              >
                <p className="text-[#3F3F46] leading-relaxed">{block.text}</p>
                <Link
                  href={block.href}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF6B2C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E55A1F] active:translate-y-px"
                >
                  {block.label}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
