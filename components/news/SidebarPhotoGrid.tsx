import Link from "next/link";
import type { Article } from "@/types/news";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Thumbnail } from "@/components/ui/Thumbnail";

interface SidebarPhotoGridProps {
  title: string;
  articles: Article[];
  href?: string;
  isVideo?: boolean;
}

export function SidebarPhotoGrid({
  title,
  articles,
  href = "/?category=20detik",
  isVideo = false,
}: SidebarPhotoGridProps) {
  return (
    <section aria-label={title}>
      <SectionHeading
        title={title}
        href={href}
        className="mb-compact border-b border-line pb-2"
      />
      <div className="grid grid-cols-2 gap-compact">
        {articles.slice(0, 4).map((article) => (
          <Link
            key={article.id}
            href={`/berita/${article.slug}`}
            className="group flex flex-col gap-1.5"
          >
            <Thumbnail
              src={article.image.src}
              alt={article.image.alt}
              ratio="16/10"
              isVideo={isVideo}
              duration={isVideo ? (article.duration ?? "01:30") : undefined}
              sizes="(max-width: 768px) 50vw, 320px"
            />
            <span className="text-micro font-semibold text-brand-accent">
              {article.category}
            </span>
            <h3 className="line-clamp-2 text-micro font-bold text-ink-primary group-hover:text-brand-primary-text transition-colors">
              {article.title}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
