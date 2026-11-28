import Image from "next/image";
import { site } from "@/data/site";

/**
 * Portrait image, or — until `site.portrait` is set — a monogram plate
 * designed to stand on its own.
 */
export function Portrait({
  priority = false,
  className = "",
}: {
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
        {site.portrait ? (
          <Image
            src={site.portrait}
            alt={`Portrait of ${site.name}`}
            fill
            preload={priority}
            sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 40vw, 90vw"
            className="object-cover grayscale-[15%]"
          />
        ) : (
          <div aria-hidden className="absolute inset-0">
            <span className="absolute inset-4 border border-line-strong/70" />
            <span className="absolute inset-0 flex items-center justify-center font-serif text-[clamp(5rem,14vw,10rem)] leading-none text-line-strong italic">
              {site.initials}
            </span>
            <span className="absolute right-8 bottom-8 left-8 flex justify-between font-mono text-[0.625rem] uppercase tracking-[0.08em] text-muted">
              <span>Build</span>
              <span>Write</span>
              <span>Explore</span>
            </span>
          </div>
        )}
      </div>
      <figcaption className="eyebrow mt-3">{site.name}</figcaption>
    </figure>
  );
}
