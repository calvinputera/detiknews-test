import Link from "next/link";

interface BrandLogoProps {
  variant?: "detikcom" | "detiknews";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-display",
} as const;

export function BrandLogo({
  variant = "detikcom",
  size = "lg",
  className = "",
}: BrandLogoProps) {
  const suffix = variant === "detiknews" ? "news" : "com";

  return (
    <Link
      href="/"
      aria-label={`Beranda ${variant}`}
      className={`inline-flex items-baseline font-extrabold tracking-tight select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      <span className="text-brand-primary-text">detik</span>
      <span className="text-brand-accent">{suffix}</span>
    </Link>
  );
}
