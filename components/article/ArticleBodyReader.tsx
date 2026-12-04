"use client";

import { useState } from "react";
import Link from "next/link";
import { PlayCircleIcon, TextAaIcon } from "@phosphor-icons/react";
import type { ArticleBodyBlock } from "@/types/news";
import { LazyImage } from "@/components/ui/LazyImage";
import { LazyVideo } from "@/components/ui/LazyVideo";

interface ArticleBodyReaderProps {
  blocks: ArticleBodyBlock[];
  authorInitials?: string;
}

// Konten utama artikel berita beserta pengatur ukuran text, sisipan "Baca Juga", serta preview video terkait
export function ArticleBodyReader({
  blocks,
  authorInitials = "(tim/tim)",
}: ArticleBodyReaderProps) {
  const [largeFont, setLargeFont] = useState(false);

  const textSizeClass = largeFont ? "text-body-lg" : "text-body";

  return (
    <div>
      {/* Kontrol ukuran text */}
      <div className="mb-card flex items-center justify-end">
        <button
          type="button"
          onClick={() => setLargeFont((prev) => !prev)}
          aria-pressed={largeFont}
          className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface-subtle px-3 py-1 text-micro font-semibold text-ink-secondary hover:border-brand-primary hover:text-brand-primary-text transition-colors cursor-pointer"
        >
          <TextAaIcon size={15} weight="bold" />
          <span>
            {largeFont ? "Ukuran Teks: Besar" : "Ukuran Teks: Standar"}
          </span>
        </button>
      </div>

      <div className="flex flex-col gap-card text-ink-primary">
        {blocks.map((block, index) => {
          if (block.type === "heading" && block.content) {
            return (
              <h2
                key={index}
                className="mt-2 text-headline-md font-extrabold text-ink-primary md:text-headline-lg"
              >
                {block.content}
              </h2>
            );
          }

          if (block.type === "readAlso" && block.readAlso) {
            return (
              <aside
                key={index}
                className="my-1 border-l-4 border-brand-primary bg-brand-primary-tint/60 py-compact pl-card pr-compact rounded-r-card"
              >
                <p className="text-micro font-semibold text-ink-muted">
                  Baca juga:
                </p>
                <Link
                  href={`/berita/${block.readAlso.slug}`}
                  className="mt-0.5 block text-headline-sm font-bold text-brand-primary-text hover:underline"
                >
                  {block.readAlso.title}
                </Link>
              </aside>
            );
          }

          if (block.type === "image" && block.image) {
            return (
              <figure key={index} className="group my-2">
                <div className="relative isolate aspect-video w-full overflow-hidden rounded-card bg-surface-muted">
                  <LazyImage
                    src={block.image.src}
                    alt={block.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="object-cover group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-1.5 text-micro text-ink-muted">
                  {block.image.caption}
                </figcaption>
              </figure>
            );
          }

          if (block.type === "video" && block.videoTitle) {
            return (
              <div
                key={index}
                className="my-2 overflow-hidden rounded-card border border-line bg-brand-navy text-ink-inverse"
              >
                {block.videoSrc && (
                  <LazyVideo
                    src={block.videoSrc}
                    poster={block.image?.src ?? "/images/news/news-live-studio-hd.png"}
                    alt={block.videoTitle}
                    sizes="(max-width: 768px) 100vw, 720px"
                    controls
                    muted={false}
                  />
                )}
                <div className="flex items-center justify-between gap-card p-card">
                  <div className="flex items-center gap-compact">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-brand-accent text-ink-inverse">
                      <PlayCircleIcon size={22} weight="fill" />
                    </span>
                    <div>
                      <p className="text-micro font-bold uppercase tracking-wide text-brand-yellow">
                        Video Terkait • {block.videoDuration ?? "01:30"}
                      </p>
                      <p className="text-headline-sm font-bold text-ink-inverse">
                        {block.videoTitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <p key={index} className={`${textSizeClass} text-ink-primary`}>
              {block.content}
            </p>
          );
        })}

        <p className="text-caption font-semibold text-ink-muted">
          {authorInitials}
        </p>
      </div>
    </div>
  );
}
