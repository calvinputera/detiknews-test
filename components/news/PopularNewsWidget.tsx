import Link from "next/link";
import type { Article } from "@/types/news";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface PopularNewsWidgetProps {
  articles: Article[];
  title?: string;
}

export function PopularNewsWidget({
  articles,
  title = "Berita Terpopuler",
}: PopularNewsWidgetProps) {
  return (
    <section id="terpopuler" aria-label={title}>
      <SectionHeading
        title={title}
        href="/#indeks"
        className="mb-compact border-b border-line pb-2"
      />
      <ol className="flex flex-col divide-y divide-line">
        {articles.map((article, index) => {
          const rank = article.popularRank ?? index + 1;
          const isTopThree = rank <= 3;

          return (
            <li key={article.id} className="py-compact">
              <Link
                href={`/berita/${article.slug}`}
                className="group flex items-start gap-compact"
              >
                <span
                  className={`mt-0.5 w-6 shrink-0 text-headline-sm font-extrabold ${
                    isTopThree ? "text-brand-accent" : "text-ink-muted"
                  }`}
                >
                  #{rank}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-2 text-caption font-bold text-ink-primary group-hover:text-brand-primary-text transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-1 text-micro text-ink-muted">
                    {article.category} • {article.timeAgo}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
