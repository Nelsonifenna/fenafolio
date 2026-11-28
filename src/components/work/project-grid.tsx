"use client";

import { useState } from "react";
import type { Project, ProjectCategory } from "@/data/types";
import { FilterTabs } from "@/components/filter-tabs";
import { ProjectCard } from "./project-card";

interface ProjectGridProps {
  projects: Project[];
  categories: ProjectCategory[];
}

export function ProjectGrid({ projects, categories }: ProjectGridProps) {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const counts: Partial<Record<ProjectCategory | "All", number>> = {
    All: projects.length,
  };
  for (const c of categories) {
    counts[c] = projects.filter((p) => p.category === c).length;
  }

  return (
    <div>
      <div className="mb-12 flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
        <FilterTabs
          label="Filter projects by category"
          options={categories}
          value={filter}
          onChange={setFilter}
          counts={counts}
        />
        <p className="eyebrow" aria-live="polite">
          Showing {visible.length} of {projects.length}
        </p>
      </div>

      {visible.length > 0 ? (
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-20">
          {visible.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={i < 2}
              headingLevel="h2"
            />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-muted">No projects in this category yet.</p>
      )}
    </div>
  );
}
