/**
 * Shared content types.
 *
 * Every piece of editable site content is described here and lives in
 * `src/data/*`. Components only read from those files — you should never
 * need to edit a component to change what the site says.
 */

/** A route in the main navigation. */
export interface NavItem {
  label: string;
  href: string;
}

/**
 * A social or professional profile.
 * Leave `url` empty ("") until you have a real link — the UI will show the
 * entry as "to be added" instead of rendering a broken or fake link.
 */
export interface SocialLink {
  label: string;
  /** Short handle or display text, e.g. "@yourname". Optional. */
  handle?: string;
  url: string;
}

export type ProjectCategory =
  | "Software"
  | "AI & Research"
  | "Web3"
  | "Technical Writing"
  | "Open Source";

/** Long-form case study content. Every section is optional. */
export interface CaseStudy {
  overview?: string;
  problem?: string;
  goals?: string[];
  role?: string;
  approach?: string;
  process?: { title: string; body: string }[];
  challenges?: string[];
  solutions?: string[];
  screenshots?: { src: string; alt: string; caption?: string }[];
  takeaways?: string[];
}

export interface Project {
  /** URL-safe identifier, used for /work/[slug]. Must be unique. */
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  year?: string;
  stack: string[];
  /** Path under /public (e.g. "/projects/my-app.png") or remote URL. */
  thumbnail?: { src: string; alt: string };
  liveUrl?: string;
  repoUrl?: string;
  /** Show on the homepage "Selected work" section. */
  featured?: boolean;
  /** Add a case study to generate a /work/[slug] page for this project. */
  caseStudy?: CaseStudy;
  /**
   * Marks sample content. Placeholder entries are visibly labelled in the
   * UI and excluded from the sitemap. Delete the flag (or the entry) when
   * you replace it with real work.
   */
  placeholder?: boolean;
}

export type WritingType =
  | "Article"
  | "Tutorial"
  | "Research"
  | "Explainer"
  | "Documentation";

export type WritingTopic = "Software" | "AI" | "Web3" | "Technical Writing";

export interface WritingEntry {
  /** Unique identifier (used as React key). */
  id: string;
  title: string;
  excerpt: string;
  type: WritingType;
  topic: WritingTopic;
  /** ISO date string, e.g. "2026-03-14". */
  date?: string;
  /** Where it was published, e.g. "Personal blog", "Dev.to". */
  publication?: string;
  url?: string;
  readingTime?: string;
  featured?: boolean;
  placeholder?: boolean;
}

export interface FocusArea {
  /** Two-digit index shown in the layout, e.g. "01". */
  index: string;
  title: string;
  description: string;
  topics: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}
