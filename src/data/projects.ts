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
 *  - `liveUrl` / `repoUrl`: leave out until public — nothing is rendered.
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
      "A digital publication designed to make information easier to discover and read across technology, AI, crypto, business, and other topics.",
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
      "A football-focused application for filtering and exploring match data. Upload a screenshot of fixtures, describe in plain English what to remove, and the app reviews each match against recent results.",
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
        "FenaFilter is a football-focused web application that helps people filter and explore football-related information and match data. It reads an uploaded screenshot of fixtures, applies the rules the user describes in plain English, and returns a cleaner image.",
      problem:
        "Making football data more accessible and useful through filtering and structured application features.",
      motivation:
        "To develop a practical application combining frontend development, football data, APIs and AI.",
      features: [
        "Reads team names, competitions and kick-off times from an uploaded fixture screenshot",
        "Turns plain-English requests into editable filtering thresholds",
        "Marks each fixture Keep, Remove or Review — missing data leads to Review, never to removal",
        "Two checkpoints: the user confirms the extracted fixtures, then confirms each removal before download",
        "Presents probabilities as estimates based on past results, not guarantees",
      ],
      role: "Application development, UI, integration of football data APIs, AI functionality, application logic, storage and testing.",
      // TODO: add approach, challenges, solutions, screenshots and takeaways
      // when you're ready — empty sections stay hidden.
    },
  },
  {
    slug: "fenaproof",
    title: "FenaProof",
    subtitle: "The live application is branded Proofline",
    summary:
      "An application for tracking real-world evidence — organising photos, updates and milestones into a clear, trackable record of work that happens somewhere you can't be.",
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
        "FenaProof is an application focused on tracking real-world evidence and organising proof of real-world activities or claims. The live product, published under the name Proofline, focuses on remote construction and renovation work.",
      problem: "Keeping real-world evidence organised and trackable.",
      features: [
        "Owners define project milestones and the evidence each one requires",
        "Contractors submit photos and updates through a secure link, without an app or account",
        "An evidence timeline with milestone tracking and before-and-after comparison",
        "AI-assisted evidence analysis that flags missing or reused images — the AI never approves anything on its own",
        "Verification reports and an audit trail",
      ],
      role: "Product development, application implementation, UI, backend integration, database setup and debugging.",
      // TODO: add motivation, approach, challenges and takeaways when ready.
    },
  },
  {
    slug: "fena-research-agent",
    title: "Fena Research Agent",
    summary:
      "A Python-based AI research assistant capable of conversational interaction, tool calling, web research and calculator-assisted tasks.",
    category: "AI / Python / Developer Tools",
    tags: ["AI", "Python"],
    status: { state: "experimental", label: "Experimental" },
    stack: ["Python", "OpenAI-compatible APIs", "MiniMax", "DDGS", "Streamlit", "JSON persistence", "pytest"],
    // No public demo or repository yet — add liveUrl / repoUrl when available.
    featured: true,
    caseStudy: {
      overview:
        "Fena Research Agent is a Python-based AI research assistant. It holds a conversation, decides when to call tools, searches the web for research, and uses a calculator for numerical tasks.",
      problem: "Combining research, calculations, and AI assistance in a single workflow.",
      features: [
        "Conversational interaction through an OpenAI-compatible API",
        "Tool calling for web research and calculator-assisted tasks",
        "Memory persisted as JSON between sessions",
        "Both a command-line interface and a Streamlit web interface",
      ],
      role: "Agent architecture, tool integration, research functionality, memory, CLI and web interface.",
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
