import Link from "next/link";
import type { Article } from "@/types/news";
import { Thumbnail } from "@/components/ui/Thumbnail";
import { MetaTimestamp } from "@/components/ui/MetaTimestamp";

interface NewsCardVerticalProps {
  article: Article;
  showMeta?: boolean;
  ratio?: "16/9" | "16/10" | "4/3";
  priority?: boolean;
}

export function NewsCardVertical({
  article,
  showMeta = false,
  ratio = "16/10",
  priority = false,
}: NewsCardVerticalProps) {
  return (
    <article className="group flex flex-col">
      <Link href={`/berita/${article.slug}`} className="flex flex-col gap-2">
        <Thumbnail
          src={article.image.src}
          alt={article.image.alt}
          ratio={ratio}
          loading={priority ? "eager" : "lazy"}
          isVideo={article.type === "video"}
          duration={article.duration}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 384px"
        />
        {showMeta && (
          <MetaTimestamp
            category={article.category}
            timeAgo={article.timeAgo}
          />
        )}
        <h3 className="line-clamp-3 text-headline-sm font-bold text-ink-primary group-hover:text-brand-primary-text transition-colors">
          {article.title}
        </h3>
      </Link>
    </article>
  );
}
