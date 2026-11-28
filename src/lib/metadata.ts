import type { Metadata } from "next";
import { site } from "@/data/site";

interface PageMetaInput {
  title: string;
  description: string;
  /** Route path, e.g. "/work". Used for the canonical URL. */
  path: string;
}

/** Builds consistent per-page metadata (title, description, canonical, OG). */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
    },
    twitter: {
      title: `${title} | ${site.name}`,
      description,
    },
  };
}
