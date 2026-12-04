import Link from "next/link";
import type { Article } from "@/types/news";
import { Badge } from "@/components/ui/Badge";
import { LazyImage } from "@/components/ui/LazyImage";
import { MetaTimestamp } from "@/components/ui/MetaTimestamp";

interface NewsHeroCardProps {
  headline: Article;
  subLinks: Article[];
}

export function NewsHeroCard({ headline, subLinks }: NewsHeroCardProps) {
  return (
    <section aria-label="Berita Utama">
      <div className="overflow-hidden rounded-feature border border-line bg-brand-navy shadow-card">
        <Link href={`/berita/${headline.slug}`} className="group block">
          <div className="relative isolate h-hero-mobile w-full overflow-hidden bg-surface-muted md:h-hero-h">
            <LazyImage
              src={headline.image.src}
              alt={headline.image.alt}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 820px"
              className="object-cover group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-transparent"
            />

            {/* Judul overlay desktop */}
            <div className="absolute inset-x-0 bottom-0 hidden p-panel md:block">
              <Badge tone="accent" className="mb-2">
                HEADLINE • {headline.category}
              </Badge>
              <h1 className="text-display font-extrabold text-ink-inverse group-hover:underline">
                {headline.title}
              </h1>
              <MetaTimestamp
                timeAgo={headline.timeAgo}
                category={headline.subCategory}
                categoryTone="inverse"
                className="mt-2 text-ink-inverse/80"
              />
            </div>
          </div>

          {/* Blok judul biru khusus mobile */}
          <div className="bg-brand-primary p-card md:hidden">
            <h1 className="text-headline-lg font-extrabold text-ink-inverse">
              {headline.title}
            </h1>
            <MetaTimestamp
              category={headline.category}
              timeAgo={headline.timeAgo}
              categoryTone="inverse"
              className="mt-2 text-ink-inverse/85"
            />
          </div>
        </Link>

        {/* Sub-berita sorotan di bawah hero desktop */}
        {subLinks.length > 0 && (
          <div className="hidden border-t border-ink-inverse/15 bg-brand-navy px-card py-compact md:grid md:grid-cols-2 md:gap-card">
            {subLinks.slice(0, 2).map((item) => (
              <Link
                key={item.id}
                href={`/berita/${item.slug}`}
                className="group flex items-start gap-2 text-caption font-semibold text-ink-inverse/90 hover:text-ink-inverse transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-pill bg-brand-accent"
                />
                <span className="line-clamp-2 group-hover:underline">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
