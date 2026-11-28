import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Small index, e.g. "01". */
  index?: string;
  label: string;
  title: ReactNode;
  /** Optional element aligned to the right on wide screens (e.g. a link). */
  action?: ReactNode;
  id?: string;
}

/** Editorial section header: index + label rule, large serif title. */
export function SectionHeading({
  index,
  label,
  title,
  action,
  id,
}: SectionHeadingProps) {
  return (
    <header className="mb-10 md:mb-14">
      <div className="flex items-center gap-4 border-t border-ink pt-4">
        {index && <span className="eyebrow text-ink">{index}</span>}
        <span className="eyebrow">{label}</span>
      </div>
      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2
          id={id}
          className="max-w-3xl font-serif text-title font-normal text-balance"
        >
          {title}
        </h2>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}
