import type { ReactNode } from "react";

interface PageHeaderProps {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}

/** Top-of-page header used on every interior page. */
export function PageHeader({ label, title, intro, children }: PageHeaderProps) {
  return (
    <header className="container-page pt-16 pb-12 md:pt-24 md:pb-16">
      <p className="eyebrow animate-rise">{label}</p>
      <h1 className="mt-6 max-w-5xl animate-rise font-serif text-display font-normal text-balance [animation-delay:80ms]">
        {title}
      </h1>
      {intro && (
        <div className="mt-8 max-w-2xl animate-rise text-lg leading-relaxed text-ink-soft text-pretty [animation-delay:160ms]">
          {intro}
        </div>
      )}
      {children}
    </header>
  );
}
