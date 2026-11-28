import type { WritingEntry } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  WRITING
 * ─────────────────────────────────────────────────────────────
 *
 * Newest first. For each piece:
 *  - `category` also drives the Writing page filter
 *  - `date`: ISO "YYYY-MM-DD" — leave out if unknown (nothing is shown)
 *  - `featured: true` shows it on the homepage (first 4)
 */
export const writing: WritingEntry[] = [
  {
    id: "protect-your-privacy-online",
    title: "How to Protect Your Privacy Online",
    excerpt:
      "Want better online privacy? This beginner-friendly guide explains how to protect your personal information and stay safer from hackers and scams.",
    category: "Tech",
    publication: "FenaDaily",
    date: "2026-07-22",
    url: "https://www.fenadaily.com/article/how-to-protect-your-privacy-online-2026-guide",
    featured: true,
  },
  {
    id: "outlier-ai-pay-2026",
    title: "How Much Does Outlier AI Pay? A 2026 Guide to Earnings, Rates, and What to Expect",
    excerpt:
      "A guide exploring Outlier AI earning potential, hourly rates, payment methods, and factors affecting earnings.",
    category: "AI",
    publication: "FenaDaily",
    date: "2026-07-14",
    url: "https://www.fenadaily.com/article/how-much-does-outlier-ai-pay-a-2026-guide-to-earnings-rates-and-what-to-expect",
    featured: true,
  },
  {
    id: "binance-review-2026",
    title: "Binance Review (2026)",
    excerpt:
      "A review exploring Binance's features, fees, security, pros and cons, and suitability for different users.",
    category: "Crypto",
    publication: "FenaDaily",
    // Publication date not provided — add `date` when known.
    url: "https://www.fenadaily.com/article/binance-review-2026",
    featured: true,
  },
];

export const featuredWriting = writing.filter((w) => w.featured).slice(0, 4);

export const writingCategories = Array.from(new Set(writing.map((w) => w.category)));

/** Link to the full publication, shown below writing lists. */
export const publicationLink = {
  label: "Read more on FenaDaily",
  url: "https://www.fenadaily.com/",
};
