interface PlaceholderBadgeProps {
  label?: string;
  className?: string;
}

/** Visible marker for sample content that still needs replacing. */
export function PlaceholderBadge({
  label = "Placeholder",
  className = "",
}: PlaceholderBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-dashed border-line-strong px-1.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-muted ${className}`}
    >
      <span aria-hidden className="size-1 rounded-full bg-accent" />
      {label}
    </span>
  );
}
