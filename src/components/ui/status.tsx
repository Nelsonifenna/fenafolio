import type { ProjectStatus } from "@/data/types";

const dot: Record<ProjectStatus["state"], string> = {
  live: "bg-accent",
  building: "bg-[#a8792a]",
  experimental: "border border-ink-soft bg-transparent",
};

/** Small "● Live" style status label. */
export function Status({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-ink-soft">
      <span aria-hidden className={`size-1.5 rounded-full ${dot[status.state]}`} />
      <span>
        <span className="sr-only">Status: </span>
        {status.label}
      </span>
    </span>
  );
}
