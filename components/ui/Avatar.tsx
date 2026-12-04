import type { ArticleComment } from "@/types/news";

interface AvatarProps {
  name: string;
  color?: ArticleComment["avatarColor"];
  size?: "sm" | "md";
}

const COLOR_MAP: Record<ArticleComment["avatarColor"], string> = {
  blue: "bg-avatar-blue text-ink-inverse",
  orange: "bg-avatar-orange text-ink-inverse",
  red: "bg-avatar-red text-ink-inverse",
  teal: "bg-avatar-teal text-ink-inverse",
};

const SIZE_MAP = {
  sm: "h-7 w-7 text-micro",
  md: "h-9 w-9 text-caption",
} as const;

export function Avatar({ name, color = "blue", size = "md" }: AvatarProps) {
  const initial = name.trim().charAt(0).toUpperCase() || "P";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-pill font-bold ${COLOR_MAP[color]} ${SIZE_MAP[size]}`}
    >
      {initial}
    </span>
  );
}
