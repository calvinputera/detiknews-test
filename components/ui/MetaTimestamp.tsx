interface MetaTimestampProps {
  category?: string;
  timeAgo: string;
  categoryTone?: "accent" | "brand" | "inverse";
  className?: string;
}

const TONE_CLASSES = {
  accent: "text-brand-accent",
  brand: "text-brand-primary-text",
  inverse: "text-ink-inverse/90",
} as const;

// Metadata ringkas kategori + waktu terbit artikel
export function MetaTimestamp({
  category,
  timeAgo,
  categoryTone = "accent",
  className = "",
}: MetaTimestampProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 text-micro font-medium text-ink-muted ${className}`}
    >
      {category && (
        <>
          <span className={`font-semibold ${TONE_CLASSES[categoryTone]}`}>
            {category}
          </span>
          <span aria-hidden="true">•</span>
        </>
      )}
      <time>{timeAgo}</time>
    </div>
  );
}
