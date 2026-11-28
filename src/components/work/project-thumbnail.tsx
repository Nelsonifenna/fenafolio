import Image from "next/image";
import type { Project } from "@/data/types";

interface ProjectThumbnailProps {
  project: Project;
  /** Pass true for above-the-fold images. */
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Shows the project screenshot. When there is no screenshot, it shows a quiet
 * typographic plate so layouts never show a broken image.
 */
export function ProjectThumbnail({
  project,
  priority = false,
  sizes = "(min-width: 64rem) 50vw, 100vw",
  className = "",
}: ProjectThumbnailProps) {
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden border border-line bg-paper-deep ${className}`}
    >
      {project.thumbnail ? (
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          sizes={sizes}
          preload={priority}
          className="object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
        />
      ) : (
        <Plate project={project} />
      )}
    </div>
  );
}

/** Typographic artwork used when a project has no screenshot. */
function Plate({ project }: { project: Project }) {
  return (
    <div
      role="img"
      aria-label={`${project.title}, ${project.category}`}
      className="absolute inset-0 bg-[linear-gradient(to_right,rgb(201_196_184/0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgb(201_196_184/0.45)_1px,transparent_1px)] bg-[size:20px_20px] transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
    >
      <svg
        aria-hidden
        className="absolute inset-0 size-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        <Motif tag={project.tags[0]} />
      </svg>
      <div aria-hidden className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-6">
        <span className="font-serif text-2xl leading-none tracking-tight text-ink md:text-3xl">
          {project.title}
        </span>
        <span className="eyebrow hidden sm:inline">{project.stack[0]}</span>
      </div>
    </div>
  );
}

/** A simple geometric motif per primary tag (decorative only). */
function Motif({ tag }: { tag?: string }) {
  const stroke = "var(--color-accent)";
  switch (tag) {
    case "AI":
      return (
        <g fill="none" stroke={stroke} strokeWidth="1">
          {[30, 55, 80, 105].map((r) => (
            <circle key={r} cx="200" cy="130" r={r} opacity={1 - r / 160} />
          ))}
          <circle cx="200" cy="130" r="3" fill={stroke} />
        </g>
      );
    case "Publishing":
      return (
        <g stroke={stroke} strokeWidth="1">
          {[80, 100, 120, 140, 160, 180].map((y, i) => (
            <line key={y} x1="120" x2={i === 5 ? 220 : 280} y1={y} y2={y} />
          ))}
        </g>
      );
    default:
      return (
        <g fill="none" stroke={stroke} strokeWidth="1">
          <rect x="120" y="70" width="160" height="120" />
          <line x1="120" x2="280" y1="90" y2="90" />
          <rect x="135" y="105" width="60" height="70" />
          <line x1="210" x2="265" y1="115" y2="115" />
          <line x1="210" x2="250" y1="130" y2="130" />
        </g>
      );
  }
}
