import Link from "next/link";
import type { Project } from "@/data/types";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { Status } from "@/components/ui/status";
import { ProjectThumbnail } from "./project-thumbnail";
import { ProjectLinks } from "./project-links";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}

/** Compact project entry used in the Work page grid. */
export function ProjectCard({
  project,
  priority,
  headingLevel: Heading = "h3",
}: ProjectCardProps) {
  const hasCaseStudy = Boolean(project.caseStudy);

  return (
    <article className="group relative flex flex-col gap-6">
      <ProjectThumbnail project={project} priority={priority} />

      <div className="flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="eyebrow">{project.category}</span>
          {project.placeholder ? <PlaceholderBadge /> : <Status status={project.status} />}
        </div>

        <Heading className="mt-4 font-serif text-3xl font-normal tracking-tight text-balance">
          {hasCaseStudy ? (
            // Stretched link: the whole card opens the case study.
            <Link
              href={`/work/${project.slug}`}
              className="after:absolute after:inset-0 after:content-['']"
            >
              <span className="link-underline">{project.title}</span>
            </Link>
          ) : (
            project.title
          )}
        </Heading>
        {project.subtitle && <p className="mt-1 text-sm text-muted">{project.subtitle}</p>}

        <p className="mt-3 max-w-prose leading-relaxed text-ink-soft text-pretty">
          {project.summary}
        </p>

        <p className="mt-5 font-mono text-xs leading-relaxed text-muted">
          <span className="sr-only">Built with: </span>
          {project.stack.join(" · ")}
        </p>

        <div className="mt-auto pt-6">
          <div className="border-t border-line pt-4">
            <ProjectLinks project={project} showCaseStudy />
          </div>
        </div>
      </div>
    </article>
  );
}
