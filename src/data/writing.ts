import type { WritingEntry } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  WRITING
 * ─────────────────────────────────────────────────────────────
 *
 * Every entry below is a PLACEHOLDER. Replace with your real writing.
 *
 * For each piece:
 *  - `date`: ISO format "YYYY-MM-DD" (leave out until real)
 *  - `url`: the live link (leave out until real — no link is rendered)
 *  - `publication`: where it lives, e.g. "Personal blog", "Hashnode"
 *  - `featured: true` shows it on the homepage (first 4 are shown)
 *  - remove `placeholder: true` once the entry is real
 */
export const writing: WritingEntry[] = [
  {
    id: "writing-1",
    title: "Article title — placeholder",
    excerpt:
      "Placeholder — a one-sentence summary of a technical article and what readers will learn from it.",
    type: "Article",
    topic: "Software",
    readingTime: "— min read",
    featured: true,
    placeholder: true,
  },
  {
    id: "writing-2",
    title: "Tutorial title — placeholder",
    excerpt:
      "Placeholder — a step-by-step tutorial. Describe what readers will build or be able to do afterwards.",
    type: "Tutorial",
    topic: "Web3",
    readingTime: "— min read",
    featured: true,
    placeholder: true,
  },
  {
    id: "writing-3",
    title: "Research note — placeholder",
    excerpt:
      "Placeholder — a research summary or paper review in AI. State the question and the key finding.",
    type: "Research",
    topic: "AI",
    readingTime: "— min read",
    featured: true,
    placeholder: true,
  },
  {
    id: "writing-4",
    title: "Explainer title — placeholder",
    excerpt:
      "Placeholder — an explainer that makes a complex concept approachable for a wider audience.",
    type: "Explainer",
    topic: "AI",
    readingTime: "— min read",
    featured: true,
    placeholder: true,
  },
  {
    id: "writing-5",
    title: "Documentation sample — placeholder",
    excerpt:
      "Placeholder — a documentation sample: API reference, getting-started guide or developer docs you wrote.",
    type: "Documentation",
    topic: "Technical Writing",
    placeholder: true,
  },
  {
    id: "writing-6",
    title: "Web3 article — placeholder",
    excerpt:
      "Placeholder — an article on a protocol, smart-contract pattern or ecosystem trend.",
    type: "Article",
    topic: "Web3",
    readingTime: "— min read",
    placeholder: true,
  },
];

export const featuredWriting = writing.filter((w) => w.featured).slice(0, 4);

export const writingTypes = Array.from(new Set(writing.map((w) => w.type)));
