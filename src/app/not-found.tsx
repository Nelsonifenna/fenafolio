import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className="container-page py-24 md:py-40">
      <p className="eyebrow">404 — Not found</p>
      <h1 className="mt-6 max-w-3xl font-serif text-display font-normal text-balance">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft">
        The link may be outdated, or the page may have moved.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/work" variant="secondary">
          View work
        </ButtonLink>
      </div>
    </div>
  );
}
