import type { ReactNode } from "react";

type BadgeTone = "brand" | "accent" | "danger" | "muted" | "live";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  brand: "bg-brand-primary-tint text-brand-primary-text",
  accent: "bg-brand-accent-tint text-brand-accent",
  danger: "bg-brand-danger text-ink-inverse",
  muted: "bg-surface-muted text-ink-secondary",
  live: "bg-brand-danger text-ink-inverse uppercase tracking-wide",
};

// Label kecil (badge) untuk kategori, status LIVE, atau penanda konten
export function Badge({
  children,
  tone = "brand",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-micro font-bold leading-none ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
