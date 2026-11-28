"use client";

import { useState } from "react";
import type { WritingEntry, WritingType } from "@/data/types";
import { FilterTabs } from "@/components/filter-tabs";
import { WritingRow } from "./writing-row";

interface WritingIndexProps {
  entries: WritingEntry[];
  types: WritingType[];
}

export function WritingIndex({ entries, types }: WritingIndexProps) {
  const [filter, setFilter] = useState<WritingType | "All">("All");
  const visible =
    filter === "All" ? entries : entries.filter((e) => e.type === filter);

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
        <FilterTabs
          label="Filter writing by type"
          options={types}
          value={filter}
          onChange={setFilter}
        />
        <p className="eyebrow" aria-live="polite">
          {visible.length} {visible.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      {visible.length > 0 ? (
        <div>
          {visible.map((entry) => (
            <WritingRow key={entry.id} entry={entry} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-muted">Nothing here yet.</p>
      )}
    </div>
  );
}
