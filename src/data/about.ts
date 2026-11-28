import type { FocusArea, SkillGroup } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  ABOUT, FOCUS AREAS & SKILLS
 * ─────────────────────────────────────────────────────────────
 *
 * The focus-area descriptions are written as a starting point from your
 * stated interests. Paragraphs marked [Placeholder] need your own words.
 * Nothing here claims employers, credentials or years of experience —
 * add those yourself only if you want them shown.
 */

export const focusAreas: FocusArea[] = [
  {
    index: "01",
    title: "Software Engineering",
    description:
      "Building reliable, well-structured software — the foundation everything else rests on.",
    topics: ["Web applications", "APIs", "Developer tools"],
  },
  {
    index: "02",
    title: "Technical Writing",
    description:
      "Documentation, tutorials and explainers that make technical work understandable and usable.",
    topics: ["Documentation", "Tutorials", "Explainers"],
  },
  {
    index: "03",
    title: "AI & Research",
    description:
      "Studying how AI systems work, reading the research, and experimenting with practical applications.",
    topics: ["Machine learning", "LLMs", "Research notes"],
  },
  {
    index: "04",
    title: "Web3 & Blockchain",
    description:
      "Exploring decentralised systems — smart contracts, protocols and the tooling around them.",
    topics: ["Smart contracts", "Protocols", "Ecosystem research"],
  },
];

/** The sentence that ties the four areas together on the homepage. */
export const focusStatement =
  "The common thread is understanding. I build things to learn how they work, and I write so that others can learn too — whether the subject is a web app, a model or a protocol.";

export const about = {
  /** Shown on the homepage About preview. */
  preview:
    "I'm drawn to the point where engineering meets explanation. Writing code teaches me how systems behave; writing about them forces me to understand them properly. This site collects both.",

  intro:
    "I'm a software developer and technical writer with a particular interest in AI and Web3. I like building things, understanding them deeply, and explaining them clearly.",

  /** [Placeholder] — replace with your own background, in your words. */
  background: [
    "[Placeholder] Write two or three short paragraphs about your background: how you got into software, what drew you to writing, and how AI and Web3 entered the picture.",
    "[Placeholder] Mention anything you want employers or collaborators to know — education, communities, or projects that shaped you. Only include what you're comfortable sharing.",
  ],

  whatIDo: [
    {
      title: "Build",
      body: "Design and develop software — from interfaces to the services behind them.",
    },
    {
      title: "Write",
      body: "Produce documentation, tutorials and technical articles for developers and wider audiences.",
    },
    {
      title: "Research",
      body: "Investigate emerging technology in AI and Web3 and share what I learn.",
    },
  ],

  /** [Placeholder] — edit to reflect what you're genuinely exploring now. */
  currentlyExploring: [
    "[Placeholder] A technology or topic you're learning",
    "[Placeholder] A research area you're reading about",
    "[Placeholder] Something you're building on the side",
  ],

  values: [
    {
      title: "Clarity",
      body: "Clear code and clear writing come from the same habit: thinking before typing.",
    },
    {
      title: "Honesty",
      body: "Represent work accurately — what it does, what it doesn't, and what is still unknown.",
    },
    {
      title: "Curiosity",
      body: "Treat unfamiliar technology as something to understand, not just something to use.",
    },
    {
      title: "Craft",
      body: "Care about details people may never consciously notice, because they still feel them.",
    },
  ],
};

/**
 * TODO: replace with the technologies you actually use.
 * These are common examples, grouped for layout purposes. While
 * `skillsArePlaceholder` is true the About page labels the list as a
 * sample — set it to false once the list is accurate.
 */
export const skillsArePlaceholder = true;

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Solidity"],
  },
  {
    label: "Frameworks & tools",
    items: ["React", "Next.js", "Node.js", "Tailwind CSS", "Git"],
  },
  {
    label: "AI",
    items: ["[Placeholder] e.g. PyTorch", "[Placeholder] e.g. LLM APIs"],
  },
  {
    label: "Web3",
    items: ["[Placeholder] e.g. Foundry", "[Placeholder] e.g. ethers.js"],
  },
  {
    label: "Writing",
    items: ["Markdown", "Docs-as-code", "[Placeholder] e.g. Docusaurus"],
  },
];
