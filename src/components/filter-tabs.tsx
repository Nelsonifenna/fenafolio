"use client";

interface FilterTabsProps<T extends string> {
  label: string;
  options: readonly T[];
  value: T | "All";
  onChange: (value: T | "All") => void;
  counts?: Partial<Record<T | "All", number>>;
}

/** Accessible filter control (a group of toggle buttons). */
export function FilterTabs<T extends string>({
  label,
  options,
  value,
  onChange,
  counts,
}: FilterTabsProps<T>) {
  const all: (T | "All")[] = ["All", ...options];
  return (
    <div role="group" aria-label={label} className="-mx-1 flex flex-wrap gap-x-1 gap-y-2">
      {all.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={`px-3 py-2 text-sm transition-colors duration-300 ${
              active
                ? "bg-ink text-paper"
                : "text-muted hover:bg-paper-deep hover:text-ink"
            }`}
          >
            {option}
            {counts?.[option] !== undefined && (
              <sup className="ml-1 font-mono text-[0.625rem]">{counts[option]}</sup>
            )}
          </button>
        );
      })}
    </div>
  );
}
