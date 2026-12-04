import Link from "next/link";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";

interface SectionHeadingProps {
  title: string;
  href?: string;
  linkLabel?: string;
  accentBar?: boolean;
  className?: string;
}

// Judul bagian (section) dengan opsi tautan "Lihat Selengkapnya >"
export function SectionHeading({
  title,
  href,
  linkLabel = "Lihat Selengkapnya",
  accentBar = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex items-center justify-between gap-compact ${className}`}
    >
      <h2 className="flex items-center gap-2 text-headline-md font-bold text-brand-primary-text">
        {accentBar && (
          <span
            aria-hidden="true"
            className="inline-block h-4 w-1 rounded-pill bg-brand-accent"
          />
        )}
        <span>{title}</span>
      </h2>
      {href && (
        <Link
          href={href}
          className="inline-flex items-center gap-0.5 text-caption font-semibold text-brand-accent hover:text-brand-accent-hover transition-colors"
        >
          <span>{linkLabel}</span>
          <CaretRightIcon size={14} weight="bold" />
        </Link>
      )}
    </div>
  );
}
