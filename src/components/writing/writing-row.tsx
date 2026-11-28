import { ArrowUpRight } from "lucide-react";
import type { WritingEntry } from "@/data/types";
import { formatDate, hasUrl } from "@/lib/format";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";

interface WritingRowProps {
  entry: WritingEntry;
  headingLevel?: "h2" | "h3";
}

/**
 * One row in an editorial index of writing. The whole row links to the
 * article when it has a URL.
 */
export function WritingRow({ entry, headingLevel: Heading = "h3" }: WritingRowProps) {
  const linked = hasUrl(entry.url);
  const meta = [entry.date && formatDate(entry.date), entry.readingTime].filter(Boolean);

  return (
    <article className="group relative grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-8 md:py-9">
      <div className="flex items-center gap-3 md:col-span-3 md:flex-col md:items-start md:gap-2">
        <span className="eyebrow text-accent">{entry.category}</span>
        {entry.publication && <span className="eyebrow">{entry.publication}</span>}
      </div>

      <div className="md:col-span-7">
        <Heading className="font-serif text-2xl font-normal leading-snug tracking-tight text-balance md:text-[1.75rem]">
          {linked ? (
            <a
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 after:content-['']"
            >
              <span className="link-underline">{entry.title}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            entry.title
          )}
        </Heading>
        <p className="mt-2 max-w-prose leading-relaxed text-ink-soft text-pretty">
          {entry.excerpt}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 md:col-span-2 md:flex-col md:items-end md:justify-start">
        {meta.length > 0 ? (
          <p className="font-mono text-xs text-muted md:text-right">
            {entry.date ? <time dateTime={entry.date}>{meta.join(" · ")}</time> : meta.join(" · ")}
          </p>
        ) : (
          <span />
        )}
        {entry.placeholder ? (
          <PlaceholderBadge />
        ) : (
          linked && (
            <ArrowUpRight
              aria-hidden
              className="size-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              strokeWidth={1.5}
            />
          )
        )}
      </div>
    </article>
  );
}
