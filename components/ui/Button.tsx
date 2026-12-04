import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "accent" | "muted" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-primary text-ink-inverse hover:bg-brand-navy focus-visible:ring-2 focus-visible:ring-brand-primary-light",
  outline:
    "border border-brand-primary text-brand-primary-text bg-surface hover:bg-brand-primary-tint",
  accent:
    "bg-brand-accent text-ink-inverse hover:bg-brand-accent-hover shadow-card",
  muted: "bg-surface-muted text-ink-primary hover:bg-line",
  ghost: "text-ink-secondary hover:bg-surface-muted hover:text-ink-primary",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-compact py-1.5 text-micro",
  md: "px-card py-2 text-caption",
  lg: "px-panel py-2.5 text-headline-sm",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  className = "",
  ariaLabel,
  disabled = false,
}: ButtonProps) {
  const baseClass =
    "inline-flex items-center justify-center gap-1.5 rounded-pill font-semibold transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
  const combinedClass = `${baseClass} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClass} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={combinedClass}
    >
      {children}
    </button>
  );
}
