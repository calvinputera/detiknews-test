"use client";

import { useState } from "react";
import Link from "next/link";
import { CaretRightIcon, FunnelIcon, XIcon } from "@phosphor-icons/react";
import type { Article } from "@/types/news";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NewsCardHorizontal } from "./NewsCardHorizontal";

interface NewsFeedSectionProps {
  articles: Article[];
  initialCategory?: string;
  initialTag?: string;
  initialQuery?: string;
}

const QUICK_CATEGORIES = [
  { label: "Semua", slug: "all" },
  { label: "detikNews", slug: "detiknews" },
  { label: "detikFinance", slug: "detikfinance" },
  { label: "detikSport", slug: "detiksport" },
  { label: "detikOto", slug: "detikoto" },
  { label: "detikTravel", slug: "detiktravel" },
  { label: "detikInet", slug: "detikinet" },
  { label: "20Detik", slug: "20detik" },
] as const;

const PAGE_SIZE = 7;

export function NewsFeedSection({
  articles,
  initialCategory,
  initialTag,
  initialQuery,
}: NewsFeedSectionProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialCategory || "all",
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleList =
    selectedSlug === "all"
      ? articles
      : articles.filter((item) => item.categorySlug === selectedSlug);

  const displayedArticles = visibleList.slice(0, visibleCount);
  const hasMore = visibleCount < visibleList.length;

  return (
    <section id="indeks" aria-label="Berita Terkini">
      <SectionHeading title="Berita Terkini" accentBar className="mb-compact" />

      {/* Indikator filter aktif dari URL pencarian atau tag */}
      {(initialTag || initialQuery) && (
        <div className="mb-compact flex flex-wrap items-center justify-between gap-2 rounded-card border border-line bg-brand-primary-tint px-card py-2 text-caption">
          <span className="flex items-center gap-1.5 text-brand-primary-text">
            <FunnelIcon size={15} weight="bold" />
            <span>
              Menampilkan hasil untuk{" "}
              <strong>
                {initialQuery ? `"${initialQuery}"` : `#${initialTag}`}
              </strong>{" "}
              ({visibleList.length} berita)
            </span>
          </span>
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-semibold text-brand-accent hover:underline"
          >
            <XIcon size={13} weight="bold" />
            <span>Reset</span>
          </Link>
        </div>
      )}

      {/* Filter chip kategori interaktif */}
      <div className="mb-compact flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
        {QUICK_CATEGORIES.map((cat) => {
          const isActive = selectedSlug === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => {
                setSelectedSlug(cat.slug);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`shrink-0 rounded-pill px-3 py-1 text-micro font-bold transition-colors cursor-pointer ${
                isActive
                  ? "bg-brand-primary text-ink-inverse"
                  : "border border-line bg-surface-subtle text-ink-secondary hover:border-brand-primary hover:text-brand-primary-text"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Daftar Card Berita */}
      {displayedArticles.length > 0 ? (
        <div className="flex flex-col">
          {displayedArticles.map((article) => (
            <NewsCardHorizontal key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-card border border-line bg-surface-subtle p-panel text-center">
          <p className="text-body font-semibold text-ink-primary">
            Belum ada berita yang sesuai filter ini.
          </p>
          <p className="mt-1 text-caption text-ink-muted">
            Coba pilih kanal lain atau reset pencarian untuk melihat berita
            terbaru.
          </p>
          <div className="mt-card">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedSlug("all")}
            >
              Tampilkan Semua Berita
            </Button>
          </div>
        </div>
      )}

      <div className="mt-panel flex flex-wrap items-center justify-center gap-compact">
        {hasMore && (
          <Button
            variant="outline"
            size="md"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            Muat Lebih Banyak
          </Button>
        )}
        {/* <Button
          variant="accent"
          size="md"
          onClick={() => {
            setSelectedSlug("all");
            setVisibleCount(articles.length);
          }}
        >
          <span>Indeks Berita</span>
          <CaretRightIcon size={15} weight="bold" />
        </Button> */}
      </div>
    </section>
  );
}
