import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/types";
import { hasUrl } from "@/lib/format";

interface ProjectLinksProps {
  project: Project;
  /** Include a "Case study" link when the project has one. */
  showCaseStudy?: boolean;
}

const linkClass =
  "relative z-10 inline-flex items-center gap-1 text-sm font-medium text-ink transition-colors hover:text-accent";

/**
 * Live site / GitHub / case study links. Only links that exist are
 * rendered — missing ones are simply left out.
 */
export function ProjectLinks({ project, showCaseStudy = false }: ProjectLinksProps) {
  const external = [
    { label: "Visit site", url: project.liveUrl },
    { label: "GitHub", url: project.repoUrl },
  ].filter((l): l is { label: string; url: string } => hasUrl(l.url));
  const caseStudy = showCaseStudy && project.caseStudy;

  if (external.length === 0 && !caseStudy) {
    return <p className="text-sm text-muted">No public link yet</p>;
  }

  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {caseStudy && (
        <li>
          <Link href={`/work/${project.slug}`} className={`group ${linkClass} text-accent!`}>
            Case study
            <ArrowRight
              aria-hidden
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
            <span className="sr-only"> for {project.title}</span>
          </Link>
        </li>
      )}
      {external.map(({ label, url }) => (
        <li key={label}>
          <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {label}
            <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.75} />
            <span className="sr-only">
              {" "}
              for {project.title} (opens in a new tab)
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
