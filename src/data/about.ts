import type { FocusArea, SkillGroup } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  ABOUT, FOCUS AREAS & SKILLS
 * ─────────────────────────────────────────────────────────────
 */

export const focusAreas: FocusArea[] = [
  {
    index: "01",
    title: "Software Development",
    description:
      "I build web apps with Next.js, React and TypeScript. So far that has included a digital publication and a few AI-assisted tools.",
    topics: ["Full-stack web apps", "APIs & integrations", "Deployment"],
  },
  {
    index: "02",
    title: "Technical Writing",
    description:
      "I write guides, reviews and explainers for FenaDaily. I try to keep them practical and easy to follow.",
    topics: ["Guides & explainers", "Reviews", "Research synthesis"],
  },
  {
    index: "03",
    title: "AI Applications",
    description:
      "I've added language models to real products, and I'm experimenting with agents that can call tools.",
    topics: ["LLM integration", "AI agents", "Tool calling"],
  },
  {
    index: "04",
    title: "Web3 & Emerging Tech",
    description:
      "This one is more research than building for now. I read about blockchain ecosystems and on-chain tech, and keep an eye on where things are going.",
    topics: ["Ecosystem research", "EVM", "On-chain technology"],
  },
];

/** The sentence that ties the four areas together on the homepage. */
export const focusStatement =
  "These overlap a lot for me. I usually learn a new tool by building something with it, and then I write about it, partly to make sure I really understand it.";

export const about = {
  /** Homepage About preview. */
  preview:
    "I'm happiest when an idea turns into something that works. Most of my learning happens along the way, by experimenting with tools I haven't used before and fixing whatever breaks.",

  /** Lead paragraph at the top of the About page. */
  intro:
    "I'm a software developer and technical writer. I like building things that are actually useful, and I spend a lot of time trying out new technology.",

  /** About page story, in sections. */
  story: [
    {
      title: "Building",
      paragraphs: [
        "I've been building web applications for the past five years. Along the way I've worked on frontend and full-stack projects, built AI-powered tools, and spent time exploring Web3.",
        "What I enjoy most is getting an idea to the point where it actually works. That usually means figuring out how something works, learning a tool I haven't used before, and solving problems as they come up. A lot of what I know, I learned by experimenting.",
      ],
    },
    {
      title: "Beyond code",
      paragraphs: [
        "Outside of development, I'm into writing, music and acting. Right now I'm learning music production, and I'm curious about how technology keeps changing the way people work and make things.",
      ],
    },
    {
      title: "Where I'm heading",
      paragraphs: [
        "Long term, I want to build things people actually need. That means finding problems worth solving and getting better at building real products around them.",
      ],
    },
  ],

  /** Short closing line, set large. */
  signOff: "I'm still learning, and I like it that way.",

  whatIDo: [
    {
      title: "Build",
      body: "Web apps and AI-powered tools, which I take all the way through to deployment.",
    },
    {
      title: "Write",
      body: "Guides, reviews and explainers on technology, AI and crypto.",
    },
    {
      title: "Explore",
      body: "New tools and technology. I learn best by trying things out.",
    },
  ],

  currentlyExploring: [
    "Music production",
    "AI agents and tool calling",
    "How technology is changing the way people work and create",
  ],
};

/**
 * Technologies and skills, grouped. Use `note` to qualify a group
 * (e.g. areas of research rather than day-to-day tools).
 */
export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Responsive web design"],
  },
  {
    label: "Backend & applications",
    items: [
      "Node.js",
      "REST APIs",
      "API integration",
      "Server-side application development",
      "Authentication and session handling",
    ],
  },
  {
    label: "Databases & storage",
    items: ["Supabase", "PostgreSQL", "Vercel Blob", "JSON-based storage and persistence"],
  },
  {
    label: "AI applications",
    items: [
      "LLM API integration",
      "AI-powered application development",
      "AI agents",
      "Tool calling",
      "Prompt engineering",
      "AI research workflows",
      "Gemini API",
      "OpenAI-compatible APIs",
    ],
  },
  {
    label: "Web3 & blockchain",
    note: "Research & exploration",
    items: [
      "Blockchain ecosystem research",
      "Web3 applications",
      "EVM ecosystem",
      "Smart contract ecosystem exploration",
      "On-chain technology research",
      "Developer ecosystem research",
    ],
  },
  {
    label: "CMS & publishing",
    items: [
      "WordPress",
      "CMS integration",
      "Headless CMS concepts",
      "Content publishing workflows",
    ],
  },
  {
    label: "SEO & web publishing",
    items: [
      "Technical SEO",
      "Sitemap implementation",
      "Google Search Console",
      "Metadata optimization",
      "Search indexing",
      "Content optimization",
    ],
  },
  {
    label: "Tools & infrastructure",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "PowerShell",
      "Vercel",
      "Docker",
      "Linux / Ubuntu",
      "Environment configuration",
      "Deployment workflows",
    ],
  },
  {
    label: "Technical communication",
    items: [
      "Technical writing",
      "Technology research",
      "Tutorials and explainers",
      "Documentation",
      "Research synthesis",
      "Content development",
    ],
  },
];
