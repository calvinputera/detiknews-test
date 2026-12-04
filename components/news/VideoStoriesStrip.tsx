"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  CaretLeftIcon,
  CaretRightIcon,
  PlayCircleIcon,
} from "@phosphor-icons/react";
import type { Article } from "@/types/news";
import { LazyImage } from "@/components/ui/LazyImage";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface VideoStoriesStripProps {
  stories: Article[];
}

export function VideoStoriesStrip({ stories }: VideoStoriesStripProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scrollByDirection(direction: "left" | "right") {
    if (!scrollRef.current) return;
    const delta = direction === "left" ? -280 : 280;
    scrollRef.current.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <section aria-label="20Detik Video Stories" className="relative">
      <SectionHeading
        title="20Detik"
        href="/?category=20detik"
        linkLabel="Lihat Semua"
        accentBar
        className="mb-compact"
      />

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollByDirection("left")}
          aria-label="Geser cerita ke kiri"
          className="hidden md:flex absolute -left-3 top-1/2 z-10 h-8 w-8 -translate-y-1/2 items-center justify-center rounded-pill border border-line bg-surface-elevated text-ink-primary shadow-card hover:bg-surface-muted cursor-pointer"
        >
          <CaretLeftIcon size={16} weight="bold" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-compact overflow-x-auto scrollbar-none scroll-smooth pb-1"
        >
          {stories.map((story) => (
            <Link
              key={story.id}
              href={`/berita/${story.slug}`}
              className="group relative isolate h-story-h w-story-w shrink-0 overflow-hidden rounded-feature bg-brand-navy shadow-card"
            >
              <LazyImage
                src={story.image.src}
                alt={story.image.alt}
                fill
                sizes="264px"
                className="object-cover group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-black/90 via-black/25 to-black/15"
              />
              <span className="absolute top-2 right-2 text-ink-inverse drop-shadow-sm">
                <PlayCircleIcon size={22} weight="fill" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-2">
                <p className="line-clamp-3 text-micro font-bold leading-snug text-ink-inverse">
                  {story.title}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByDirection("right")}
          aria-label="Geser cerita ke kanan"
          className="hidden md:flex absolute -right-3 top-1/2 z-10 h-8 w-8 -translate-y-1/2 items-center justify-center rounded-pill border border-line bg-surface-elevated text-ink-primary shadow-card hover:bg-surface-muted cursor-pointer"
        >
          <CaretRightIcon size={16} weight="bold" />
        </button>
      </div>
    </section>
  );
}
