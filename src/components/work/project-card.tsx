import Link from "next/link";
import type { Project } from "@/data/types";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { ProjectThumbnail } from "./project-thumbnail";
import { ProjectLinks } from "./project-links";

interface ProjectCardProps {
  project: Project;
  /** Large = wide horizontal layout on desktop (used for a lead project). */
  size?: "default" | "large";
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}

export function ProjectCard({
  project,
  size = "default",
  priority,
  headingLevel: Heading = "h3",
}: ProjectCardProps) {
  const hasCaseStudy = Boolean(project.caseStudy);
  const href = `/work/${project.slug}`;
  const large = size === "large";

  return (
    <article
      className={`group relative flex flex-col gap-6 ${
        large ? "md:grid md:grid-cols-12 md:items-end md:gap-10" : ""
      }`}
    >
      <ProjectThumbnail
        project={project}
        priority={priority}
        className={large ? "md:col-span-7" : ""}
        sizes={large ? "(min-width: 48rem) 58vw, 100vw" : undefined}
      />

      <div className={`flex flex-col ${large ? "md:col-span-5 md:pb-2" : ""}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="eyebrow">{project.category}</span>
          {project.year && (
            <>
              <span aria-hidden className="text-line-strong">
                /
              </span>
              <span className="eyebrow">{project.year}</span>
            </>
          )}
          {project.placeholder && <PlaceholderBadge className="ml-auto" />}
        </div>

        <Heading
          className={`mt-4 font-serif font-normal tracking-tight text-balance ${
            large ? "text-3xl md:text-4xl" : "text-2xl md:text-[1.75rem]"
          }`}
        >
          {hasCaseStudy ? (
            // Stretched link: the whole card becomes clickable.
            <Link
              href={href}
              className="after:absolute after:inset-0 after:content-['']"
            >
              <span className="link-underline">{project.title}</span>
            </Link>
          ) : (
            project.title
          )}
        </Heading>

        <p className="mt-3 max-w-prose leading-relaxed text-ink-soft text-pretty">
          {project.summary}
        </p>

        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1" aria-label="Technologies">
          {project.stack.map((tech) => (
            <li key={tech} className="font-mono text-xs text-muted">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
          <ProjectLinks project={project} />
          {hasCaseStudy && (
            <span className="text-sm font-medium text-accent" aria-hidden>
              Case study →
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
