import { ArrowUpRight } from "lucide-react";
import { socials } from "@/data/site";
import { hasUrl } from "@/lib/format";

interface SocialLinksProps {
  /** "list" = full rows with dividers; "inline" = compact footer style. */
  variant?: "list" | "inline";
}

/**
 * Renders social profiles from `src/data/site.ts`. Entries without a URL are
 * shown as "To be added" text — never as a link.
 */
export function SocialLinks({ variant = "list" }: SocialLinksProps) {
  if (variant === "inline") {
    return (
      <ul className="flex flex-col gap-3">
        {socials.map((s) => (
          <li key={s.label}>
            {hasUrl(s.url) ? (
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-sm text-ink"
              >
                {s.label}
              </a>
            ) : (
              <span className="text-sm text-muted">
                {s.label}{" "}
                <span className="font-mono text-[0.625rem] uppercase tracking-wider">
                  · to be added
                </span>
              </span>
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="border-t border-line">
      {socials.map((s) => (
        <li key={s.label} className="border-b border-line">
          {hasUrl(s.url) ? (
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent"
            >
              <span className="text-base">{s.label}</span>
              <span className="flex items-center gap-2 text-sm text-muted group-hover:text-accent">
                {s.handle}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </span>
            </a>
          ) : (
            <div className="flex items-center justify-between gap-4 py-4">
              <span className="text-base text-ink-soft">{s.label}</span>
              <span className="eyebrow">To be added</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
