import type { Project } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS
 * ─────────────────────────────────────────────────────────────
 *
 * To add a project, copy an entry and give it a unique `slug`.
 *  - `tags` drive the Work page filter.
 *  - `thumbnail`: put an image in /public/projects/ and reference it as
 *    "/projects/name.webp". Without one, a typographic plate is shown.
 *  - `liveUrl` / `repoUrl`: leave out until public. Nothing is rendered.
 *  - `caseStudy`: generates /work/<slug>. Sections you leave out are hidden.
 *  - `featured: true` shows the project on the homepage.
 *
 * Screenshots in /public/projects/ were captured from each live site's
 * homepage on 2026-11-28. Replace them with your own whenever you like.
 */
export const projects: Project[] = [
  {
    slug: "fenadaily",
    title: "FenaDaily",
    summary:
      "A digital publication covering technology, AI, crypto, business and more. I built it to make articles easy to find and easy to read.",
    category: "Publishing / Web Development",
    tags: ["Web", "Publishing"],
    status: { state: "live", label: "Live · ongoing development" },
    stack: ["Next.js", "React", "TypeScript", "WordPress", "APIs", "Vercel", "SEO tools"],
    thumbnail: {
      src: "/projects/fenadaily.webp",
      alt: "FenaDaily homepage, showing a lead article and a list of the latest stories by category",
    },
    liveUrl: "https://www.fenadaily.com/",
    repoUrl: "https://github.com/Nelsonifenna/fenadaily",
    featured: true,
  },
  {
    slug: "fenafilter",
    title: "FenaFilter",
    summary:
      "A football app for filtering match data. You upload a screenshot of fixtures, describe in plain English what you want removed, and it checks each match against recent results.",
    category: "Web Application / AI / Football",
    tags: ["Web", "AI"],
    status: { state: "live", label: "Live · evolving" },
    stack: ["Next.js 16", "React 19", "TypeScript", "Vercel Blob", "Gemini API", "API-Football"],
    thumbnail: {
      src: "/projects/fenafilter.webp",
      alt: "FenaFilter landing page with the headline “Your football screenshots. Your rules. AI-powered filtering.” beside an illustrated fixture list",
    },
    liveUrl: "https://fenafilter.vercel.app/",
    featured: true,
    caseStudy: {
      overview:
        "FenaFilter is a web app for working with football fixtures. You upload a screenshot of a fixture list and describe, in plain English, which matches you want removed. The app reads the screenshot, checks each match against recent results, and gives you back a cleaner image.",
      problem:
        "Football data is useful, but it isn't easy to work with when it's sitting in a screenshot or a long fixture list. I wanted to make it easier to filter and actually use.",
      motivation:
        "I wanted to build a practical app that combined frontend work with football data, external APIs and AI.",
      features: [
        "Reads team names, competitions and kick-off times from an uploaded fixture screenshot",
        "Turns plain-English requests into editable filtering thresholds",
        "Marks each fixture Keep, Remove or Review. If data is missing, the fixture goes to Review instead of being removed",
        "Two checkpoints: the user confirms the extracted fixtures, then confirms each removal before download",
        "Presents probabilities as estimates based on past results, not guarantees",
      ],
      role: "My work covered application development, the UI, integrating the football data APIs, the AI features, application logic, storage and testing.",
      // TODO: add approach, challenges, solutions, screenshots and takeaways
      // when you're ready. Empty sections stay hidden.
    },
  },
  {
    slug: "fenaproof",
    title: "FenaProof",
    subtitle: "The live application is branded Proofline",
    summary:
      "An application for tracking real-world work through photos, updates and milestones, giving teams a clear record of progress even when they can't be on-site.",
    category: "Web Application / Evidence Tracking",
    tags: ["Web", "AI"],
    status: { state: "live", label: "Live · evolving" },
    stack: ["Next.js", "TypeScript", "Supabase", "Gemini", "Vercel"],
    thumbnail: {
      src: "/projects/fenaproof.webp",
      alt: "Proofline landing page with the headline “The work happened. Now prove it.” above a demo milestone review",
    },
    liveUrl: "https://fenaproof.vercel.app/",
    featured: true,
    caseStudy: {
      overview:
        "FenaProof helps people keep track of evidence for work happening in the real world. The live version is called Proofline and is aimed at remote construction and renovation projects, where the owner can't always be there to check progress in person.",
      problem:
        "When work is happening somewhere you can't see it, the photos and updates tend to end up scattered. I wanted one place to keep that evidence organised and easy to follow.",
      features: [
        "Owners define project milestones and the evidence each one requires",
        "Contractors submit photos and updates through a secure link, without an app or account",
        "An evidence timeline with milestone tracking and before-and-after comparison",
        "AI-assisted analysis that flags missing or reused images. The AI points things out but never approves anything on its own",
        "Verification reports and an audit trail",
      ],
      role: "My work covered product development, building the application, the UI, backend integration, database setup and debugging.",
      // TODO: add motivation, approach, challenges and takeaways when ready.
    },
  },
  {
    slug: "fena-research-agent",
    title: "Fena Research Agent",
    summary:
      "A Python research assistant you can chat with. When a question needs it, the agent calls tools to search the web or run calculations.",
    category: "AI / Python / Developer Tools",
    tags: ["AI", "Python"],
    status: { state: "experimental", label: "Experimental" },
    stack: ["Python", "OpenAI-compatible APIs", "MiniMax", "DDGS", "Streamlit", "JSON persistence", "pytest"],
    // No public demo or repository yet. Add liveUrl / repoUrl when available.
    featured: true,
    caseStudy: {
      overview:
        "Fena Research Agent is an AI research assistant written in Python. You talk to it like a chatbot, and it decides when to use its tools, either searching the web or using a calculator for anything numerical.",
      problem:
        "Research often means switching between a search engine, a calculator and an AI chat. I wanted to see if I could bring all three into one workflow.",
      features: [
        "Conversational interaction through an OpenAI-compatible API",
        "Tool calling for web research and calculator-assisted tasks",
        "Memory persisted as JSON between sessions",
        "Both a command-line interface and a Streamlit web interface",
      ],
      role: "My work covered the agent architecture, tool integration, the research features, memory, and both the CLI and the web interface.",
      // TODO: add approach, challenges and takeaways when ready.
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

export const projectTags = Array.from(new Set(projects.flatMap((p) => p.tags)));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Projects that have a case study page at /work/[slug]. */
export const caseStudyProjects = projects.filter((p) => p.caseStudy);
