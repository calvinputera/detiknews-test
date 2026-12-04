import Link from "next/link";
import type { Article } from "@/types/news";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NewsCardVertical } from "@/components/news/NewsCardVertical";

interface ArticleRelatedListsProps {
  related: Article[];
  recommended: Article[];
  regional: Article[];
}

// Kumpulan Berita Terkait
export function ArticleRelatedLists({
  related,
  recommended,
  regional,
}: ArticleRelatedListsProps) {
  return (
    <div className="mt-section flex flex-col gap-section">
      {/* Berita Terkait */}
      <section
        aria-label="Berita Terkait"
        className="border-t border-line pt-panel"
      >
        <SectionHeading
          title="Berita Terkait"
          accentBar
          className="mb-compact"
        />
        <ul className="grid grid-cols-1 gap-x-panel gap-y-compact sm:grid-cols-2">
          {related.map((item) => (
            <li key={item.id}>
              <Link
                href={`/berita/${item.slug}`}
                className="flex items-start gap-2 text-caption font-bold text-ink-primary hover:text-brand-primary-text transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-brand-primary"
                />
                <span className="line-clamp-2">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Rekomendasi Untuk Anda */}
      <section
        aria-label="Rekomendasi Untuk Anda"
        className="border-t border-line pt-panel"
      >
        <SectionHeading
          title="Rekomendasi Untuk Anda"
          href="/#indeks"
          accentBar
          className="mb-card"
        />
        <div className="grid grid-cols-2 gap-card md:grid-cols-3">
          {recommended.map((item) => (
            <NewsCardVertical key={item.id} article={item} showMeta />
          ))}
        </div>
      </section>

      {/* Berita Daerah Lainnya */}
      <section
        aria-label="Berita Daerah Lainnya"
        className="border-t border-line pt-panel"
      >
        <SectionHeading
          title="Berita Lainnya"
          href="/#indeks"
          accentBar
          className="mb-card"
        />
        <div className="grid grid-cols-2 gap-card md:grid-cols-4">
          {regional.slice(0, 4).map((item) => (
            <NewsCardVertical key={item.id} article={item} showMeta />
          ))}
        </div>
      </section>
    </div>
  );
}
