import Image from "next/image";
import type { Project, ProjectCategory } from "@/data/types";

interface ProjectThumbnailProps {
  project: Project;
  /** Pass true for above-the-fold images. */
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Shows the project screenshot, or — until one is provided — a quiet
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
      className={`relative aspect-[4/3] overflow-hidden bg-paper-deep ${className}`}
    >
      {project.thumbnail ? (
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          sizes={sizes}
          preload={priority}
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
        />
      ) : (
        <PlaceholderPlate category={project.category} title={project.title} />
      )}
    </div>
  );
}

function PlaceholderPlate({
  category,
  title,
}: {
  category: ProjectCategory;
  title: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Image placeholder for ${title}`}
      className="absolute inset-0 bg-[linear-gradient(to_right,rgb(201_196_184/0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgb(201_196_184/0.45)_1px,transparent_1px)] bg-[size:20px_20px] transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
    >
      <svg
        aria-hidden
        className="absolute inset-0 size-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        <Motif category={category} />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 md:p-5">
        <span className="eyebrow">{category}</span>
        <span className="eyebrow">Image to be added</span>
      </div>
    </div>
  );
}

/** A simple geometric motif per category — decorative only. */
function Motif({ category }: { category: ProjectCategory }) {
  const stroke = "var(--color-accent)";
  switch (category) {
    case "AI & Research":
      return (
        <g fill="none" stroke={stroke} strokeWidth="1">
          {[30, 55, 80, 105].map((r) => (
            <circle key={r} cx="200" cy="140" r={r} opacity={1 - r / 160} />
          ))}
        </g>
      );
    case "Web3":
      return (
        <g fill="none" stroke={stroke} strokeWidth="1">
          {[120, 170, 220, 270].map((x, i) => (
            <rect key={x} x={x - 18} y={122 + (i % 2) * 8} width="36" height="36" />
          ))}
          <path d="M138 140H152M188 148H202M238 140H252" />
        </g>
      );
    case "Technical Writing":
      return (
        <g stroke={stroke} strokeWidth="1">
          {[90, 110, 130, 150, 170, 190].map((y, i) => (
            <line key={y} x1="120" x2={i === 5 ? 220 : 280} y1={y} y2={y} />
          ))}
        </g>
      );
    case "Open Source":
      return (
        <g fill="none" stroke={stroke} strokeWidth="1">
          <path d="M140 200V100M140 150C140 120 200 130 220 100M140 170C170 170 230 175 260 140" />
          <circle cx="140" cy="100" r="5" />
          <circle cx="220" cy="100" r="5" />
          <circle cx="260" cy="140" r="5" />
          <circle cx="140" cy="200" r="5" />
        </g>
      );
    default:
      return (
        <g fill="none" stroke={stroke} strokeWidth="1">
          <rect x="120" y="80" width="160" height="120" />
          <line x1="120" x2="280" y1="100" y2="100" />
          <rect x="135" y="115" width="60" height="70" />
          <line x1="210" x2="265" y1="125" y2="125" />
          <line x1="210" x2="250" y1="140" y2="140" />
        </g>
      );
  }
}
