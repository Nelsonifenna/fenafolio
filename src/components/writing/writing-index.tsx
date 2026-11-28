"use client";

import { useState } from "react";
import type { WritingEntry } from "@/data/types";
import { FilterTabs } from "@/components/filter-tabs";
import { WritingRow } from "./writing-row";

interface WritingIndexProps {
  entries: WritingEntry[];
  categories: string[];
}

export function WritingIndex({ entries, categories }: WritingIndexProps) {
  const [filter, setFilter] = useState<string>("All");
  const visible =
    filter === "All" ? entries : entries.filter((e) => e.category === filter);

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
        <FilterTabs
          label="Filter writing by category"
          options={categories}
          value={filter}
          onChange={setFilter}
        />
        <p className="eyebrow" aria-live="polite">
          {visible.length} {visible.length === 1 ? "article" : "articles"}
        </p>
      </div>

      {visible.length > 0 ? (
        <div>
          {visible.map((entry) => (
            <WritingRow key={entry.id} entry={entry} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-muted">Nothing in this category yet.</p>
      )}
    </div>
  );
}
