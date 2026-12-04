import Link from "next/link";
import type { Article } from "@/types/news";
import { Thumbnail } from "@/components/ui/Thumbnail";
import { MetaTimestamp } from "@/components/ui/MetaTimestamp";

interface NewsCardHorizontalProps {
  article: Article;
  compact?: boolean;
}

export function NewsCardHorizontal({
  article,
  compact = false,
}: NewsCardHorizontalProps) {
  return (
    <article className="group border-b border-line py-compact last:border-b-0 sm:py-card">
      <Link
        href={`/berita/${article.slug}`}
        className="flex items-start gap-compact sm:gap-card"
      >
        <div
          className={`shrink-0 ${
            compact ? "w-thumb-xs sm:w-thumb-sm" : "w-thumb-sm sm:w-thumb-md"
          }`}
        >
          <Thumbnail
            src={article.image.src}
            alt={article.image.alt}
            ratio="4/3"
            isVideo={article.type === "video"}
            duration={article.duration}
            sizes="(max-width: 640px) 160px, 320px"
          />
        </div>

        <div className="min-w-0 flex-1">
          <MetaTimestamp
            category={article.category}
            timeAgo={article.timeAgo}
            className="mb-1"
          />
          <h3
            className={`font-bold text-ink-primary group-hover:text-brand-primary-text transition-colors ${
              compact
                ? "line-clamp-2 text-caption sm:text-headline-sm"
                : "line-clamp-3 text-headline-sm sm:text-headline-md"
            }`}
          >
            {article.title}
          </h3>
          {!compact && (
            <p className="mt-1.5 hidden line-clamp-2 text-caption text-ink-secondary sm:block">
              {article.excerpt}
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}
