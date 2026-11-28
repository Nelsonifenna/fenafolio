import type { NavItem, SocialLink } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — edit this file first.
 * ─────────────────────────────────────────────────────────────
 *
 * Anything marked  TODO  still needs your real information.
 * Empty strings ("") are intentional: the UI hides or labels
 * missing values instead of showing invented ones.
 */

/**
 * The public URL of the site, used for canonical links, Open Graph and the
 * sitemap. Resolution order:
 *  1. NEXT_PUBLIC_SITE_URL  (set this in Vercel once you buy a domain)
 *  2. VERCEL_PROJECT_PRODUCTION_URL  (set automatically by Vercel)
 *  3. http://localhost:3000  (local development)
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const site = {
  name: "Ifenna Nelson Agada",
  /** Short form used in the navigation wordmark. */
  shortName: "Ifenna Agada",
  /** Initials used in the favicon and monogram. */
  initials: "IA",
  role: "Software Developer · Technical Writer · AI & Web3",
  url: resolveSiteUrl(),

  /** Used as the default <meta name="description">. */
  description:
    "Ifenna Nelson Agada is a software developer and technical writer working across AI and Web3 — building software and explaining how it works.",

  /** TODO: add your public email address, e.g. "hello@yourdomain.com". */
  email: "",

  /**
   * Optional. Leave empty to keep your location private.
   * Shown only in the About page sidebar when filled in.
   */
  location: "",

  /** TODO: set to true when you are open to new roles or projects. */
  availability: {
    show: false,
    label: "Open to select projects and roles",
  },

  /** Path under /public to your portrait, e.g. "/images/portrait.jpg". */
  portrait: "" as string,
} as const;

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * TODO: add your real profile URLs. Entries with an empty `url`
 * are shown as "To be added" and never rendered as links.
 * Remove any platforms you don't use, or add new ones.
 */
export const socials: SocialLink[] = [
  { label: "GitHub", url: "" },
  { label: "LinkedIn", url: "" },
  { label: "X / Twitter", url: "" },
  { label: "Medium / Blog", url: "" },
];

/** Hero and homepage copy. */
export const hero = {
  eyebrow: "Software · Writing · AI · Web3",
  headline: "I build software and write about how it works.",
  /** A word or phrase from the headline to set in italic accent. Optional. */
  headlineEmphasis: "write",
  intro:
    "I'm Ifenna — a software developer and technical writer. I work where code, research and communication meet: shipping tools, studying emerging technology in AI and Web3, and turning complex systems into writing people can actually use.",
};

export const closingMessage = "Thanks for reading this far.";
