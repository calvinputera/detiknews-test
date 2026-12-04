interface AdSlotProps {
  variant?: "leaderboard" | "rectangle" | "banner";
  label?: string;
  className?: string;
}

const VARIANT_HEIGHT: Record<NonNullable<AdSlotProps["variant"]>, string> = {
  leaderboard: "h-ad-top",
  rectangle: "h-ad-box",
  banner: "h-20",
};

export function AdSlot({
  variant = "leaderboard",
  label = "Advertisement",
  className = "",
}: AdSlotProps) {
  return (
    <aside
      aria-label={label}
      className={`flex w-full items-center justify-center rounded-card border border-dashed border-line bg-surface-ad text-micro font-medium tracking-wide text-ink-muted ${VARIANT_HEIGHT[variant]} ${className}`}
    >
      <span>{label}</span>
    </aside>
  );
}
