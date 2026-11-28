import { site } from "@/data/site";

/** Large email link, or a clear placeholder until `site.email` is set. */
export function EmailLink({ className = "" }: { className?: string }) {
  if (!site.email) {
    return (
      <p className={`font-serif text-muted ${className}`}>
        your.email@address
        <span className="eyebrow mt-2 block">Email to be added in src/data/site.ts</span>
      </p>
    );
  }
  return (
    <a
      href={`mailto:${site.email}`}
      className={`link-underline font-serif break-all ${className}`}
    >
      {site.email}
    </a>
  );
}
