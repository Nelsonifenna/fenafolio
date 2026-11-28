import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/types";
import { hasUrl } from "@/lib/format";

/**
 * Live / Source links. Missing URLs render as muted "pending" text so
 * there are never dead links.
 */
export function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: "Live site", url: project.liveUrl },
    { label: "Source", url: project.repoUrl },
  ];

  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map(({ label, url }) => (
        <li key={label}>
          {hasUrl(url) ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent"
            >
              {label}
              <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.75} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <span className="text-sm text-muted">
              {label}{" "}
              <span className="font-mono text-[0.625rem] uppercase tracking-wider">
                · pending
              </span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
