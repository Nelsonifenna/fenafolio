import Image from "next/image";
import { site } from "@/data/site";

/** Portrait image, or a monogram plate until `site.portrait` is set. */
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
          <div
            role="img"
            aria-label="Portrait placeholder"
            className="absolute inset-0 flex items-center justify-center"
          >
            <span
              aria-hidden
              className="font-serif text-[clamp(5rem,14vw,10rem)] leading-none text-line-strong italic"
            >
              {site.initials}
            </span>
            <span aria-hidden className="absolute inset-4 border border-line-strong/70" />
          </div>
        )}
      </div>
      <figcaption className="eyebrow mt-3 flex justify-between gap-4">
        <span>{site.name}</span>
        {!site.portrait && <span>Portrait to be added</span>}
      </figcaption>
    </figure>
  );
}
