import type { NavItem, SocialLink } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS
 * ─────────────────────────────────────────────────────────────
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
  /** Display name. Its first word is used for "Hi, I'm …" and the footer credit. */
  name: "Nelson J Fena",
  /** Short form used in the navigation wordmark. */
  shortName: "Nelson J Fena",
  /** Initials used in the monogram (the favicon is src/app/icon.svg). */
  initials: "NF",
  role: "Software Developer · Technical Writer · AI & Web3",
  url: resolveSiteUrl(),

  /** Used as the default <meta name="description">. */
  description:
    "Nelson J Fena is a software developer and technical writer building digital products and exploring software, AI and emerging technology.",

  /** Public email — used across the site and by the contact form. */
  email: "nelsonjosep1878@gmail.com",

  /**
   * Optional. Leave empty to keep your location private.
   * Shown only in the About page sidebar when filled in.
   */
  location: "",

  /** Set `show: true` to display an availability line in the hero. */
  availability: {
    show: true,
    label:
      "Open to freelance projects, technical writing, AI-related work, and interesting collaborations.",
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

/** Profiles shown in the footer, homepage, About and Contact pages. */
export const socials: SocialLink[] = [
  { label: "GitHub", handle: "Nelsonifenna", url: "https://github.com/Nelsonifenna" },
  { label: "LinkedIn", handle: "nelsonjosep", url: "https://www.linkedin.com/in/nelsonjosep" },
  { label: "X", handle: "@mrfecox", url: "https://x.com/mrfecox" },
  { label: "FenaDaily", handle: "fenadaily.com", url: "https://www.fenadaily.com/" },
];

/** Hero and homepage copy. */
export const hero = {
  eyebrow: "Software · Writing · AI · Web3",
  headline:
    "I build digital products and explore ideas at the intersection of software, AI, and emerging technology.",
  /** A phrase from the headline to set in italic accent. Optional. */
  headlineEmphasis: "software, AI, and emerging technology",
  intro:
    "I'm a software developer and technical writer interested in building useful digital products and exploring emerging technologies. My work spans web development, AI-powered applications, technical research, and writing. I enjoy learning by building, adapting to new tools, and turning ideas into real-world products.",
};

export const closingMessage = "Always exploring, building, and adapting.";
