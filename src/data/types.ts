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
 * A social or professional profile. Entries with an empty `url` are not
 * rendered as links.
 */
export interface SocialLink {
  label: string;
  /** Short handle or display text, e.g. "@yourname". Optional. */
  handle?: string;
  url: string;
}

/**
 * Long-form case study content. Every section is optional — sections left
 * out are hidden on the page, so only add what is true and known.
 */
export interface CaseStudy {
  overview?: string;
  problem?: string;
  /** Why you built it. */
  motivation?: string;
  /** What the product does — list only features you have verified. */
  features?: string[];
  role?: string;
  goals?: string[];
  approach?: string;
  process?: { title: string; body: string }[];
  challenges?: string[];
  solutions?: string[];
  screenshots?: { src: string; alt: string; caption?: string }[];
  takeaways?: string[];
}

/**
 * Project status, shown as a small labelled indicator.
 * `state` controls the dot colour; `label` is the visible text.
 */
export interface ProjectStatus {
  state: "live" | "building" | "experimental";
  label: string;
}

export interface Project {
  /** URL-safe identifier, used for /work/[slug]. Must be unique. */
  slug: string;
  title: string;
  /** Optional line under the title, e.g. an alternate product name. */
  subtitle?: string;
  summary: string;
  /** Display category, e.g. "Publishing / Web Development". */
  category: string;
  /**
   * Short tags used by the Work page filter, e.g. ["Web", "AI"].
   * The first tag also picks the placeholder artwork when there is no image.
   */
  tags: string[];
  status: ProjectStatus;
  year?: string;
  stack: string[];
  /** Path under /public (e.g. "/projects/my-app.webp") or remote URL. */
  thumbnail?: { src: string; alt: string };
  liveUrl?: string;
  repoUrl?: string;
  /** Show on the homepage "Selected work" section. */
  featured?: boolean;
  /** Add a case study to generate a /work/[slug] page for this project. */
  caseStudy?: CaseStudy;
  /** Marks sample content: labelled in the UI, excluded from the sitemap. */
  placeholder?: boolean;
}

export interface WritingEntry {
  /** Unique identifier (used as React key). */
  id: string;
  title: string;
  excerpt: string;
  /** Category, also used by the Writing page filter, e.g. "AI". */
  category: string;
  /** ISO date string, e.g. "2026-03-14". Leave out if unknown. */
  date?: string;
  /** Where it was published, e.g. "FenaDaily". */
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
  /** Optional qualifier, e.g. "Research & exploration". */
  note?: string;
}
