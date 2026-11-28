import Link from "next/link";
import type { Project } from "@/data/types";
import { hasUrl } from "@/lib/format";
import { Status } from "@/components/ui/status";
import { ProjectThumbnail } from "./project-thumbnail";
import { ProjectLinks } from "./project-links";

interface ProjectFeatureProps {
  project: Project;
  index: number;
  priority?: boolean;
}

/**
 * Large numbered project row used on the homepage. Alternates image side
 * on wide screens for an editorial rhythm.
 */
export function ProjectFeature({ project, index, priority }: ProjectFeatureProps) {
  const number = String(index + 1).padStart(2, "0");
  const flip = index % 2 === 1;

  // The image links to the case study, or to the live site if there is none.
  const imageHref = project.caseStudy
    ? `/work/${project.slug}`
    : hasUrl(project.liveUrl)
      ? project.liveUrl
      : undefined;

  const image = (
    <ProjectThumbnail
      project={project}
      priority={priority}
      sizes="(min-width: 48rem) 55vw, 100vw"
    />
  );

  return (
    <article className="group grid gap-8 border-t border-line py-10 md:grid-cols-12 md:items-center md:gap-12 md:py-16">
      <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        {imageHref ? (
          imageHref.startsWith("/") ? (
            <Link href={imageHref} tabIndex={-1} aria-hidden>
              {image}
            </Link>
          ) : (
            <a href={imageHref} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden>
              {image}
            </a>
          )
        ) : (
          image
        )}
      </div>

      <div className="flex flex-col md:col-span-5">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-ink">{number}</span>
          <span aria-hidden className="h-px w-8 bg-line-strong" />
          <Status status={project.status} />
        </div>

        <h3 className="mt-6 font-serif text-4xl font-normal tracking-tight md:text-5xl">
          {project.title}
        </h3>
        {project.subtitle && <p className="mt-2 text-sm text-muted">{project.subtitle}</p>}

        <p className="mt-5 text-lg leading-relaxed text-ink-soft text-pretty">
          {project.summary}
        </p>

        <dl className="mt-8 border-t border-line text-sm">
          <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-3">
            <dt className="eyebrow pt-0.5">Type</dt>
            <dd>{project.category}</dd>
          </div>
          <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-3">
            <dt className="eyebrow pt-0.5">Stack</dt>
            <dd className="text-ink-soft">{project.stack.join(", ")}</dd>
          </div>
        </dl>

        <div className="mt-6">
          <ProjectLinks project={project} showCaseStudy />
        </div>
      </div>
    </article>
  );
}
