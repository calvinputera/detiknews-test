import Link from "next/link";
import type { PopularTag } from "@/types/news";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface TagPopulerWidgetProps {
  tags: PopularTag[];
  layout?: "list" | "grid";
  title?: string;
}

export function TagPopulerWidget({
  tags,
  layout = "list",
  title = "Tag Populer",
}: TagPopulerWidgetProps) {
  return (
    <section aria-label={title} className="rounded-card bg-surface">
      <SectionHeading title={title} className="mb-compact" />
      <ul
        className={
          layout === "grid"
            ? "grid grid-cols-2 gap-x-compact gap-y-2"
            : "flex flex-col gap-2"
        }
      >
        {tags.map((tag) => (
          <li key={tag.id}>
            <Link
              href={`/?tag=${encodeURIComponent(tag.slug)}`}
              className="group flex items-center gap-2 rounded-sm py-0.5 text-headline-sm font-semibold text-ink-primary hover:text-brand-primary-text transition-colors"
            >
              <span
                aria-hidden="true"
                className={
                  layout === "grid"
                    ? "font-bold text-brand-accent"
                    : "font-bold text-ink-muted group-hover:text-brand-accent"
                }
              >
                #
              </span>
              <span className="truncate">{tag.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
