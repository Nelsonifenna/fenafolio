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
      "Web applications built with Next.js, React and TypeScript — from a digital publication to AI-assisted tools.",
    topics: ["Full-stack web apps", "APIs & integrations", "Deployment"],
  },
  {
    index: "02",
    title: "Technical Writing",
    description:
      "Guides, reviews and explainers that make technology easier to understand, published on FenaDaily.",
    topics: ["Guides & explainers", "Reviews", "Research synthesis"],
  },
  {
    index: "03",
    title: "AI Applications",
    description:
      "Integrating language models into real products, and experimenting with agents and tool calling.",
    topics: ["LLM integration", "AI agents", "Tool calling"],
  },
  {
    index: "04",
    title: "Web3 & Emerging Tech",
    description:
      "Researching blockchain ecosystems and on-chain technology, and following where emerging tech is heading.",
    topics: ["Ecosystem research", "EVM", "On-chain technology"],
  },
];

/** The sentence that ties the four areas together on the homepage. */
export const focusStatement =
  "The common thread is learning by building. I pick up unfamiliar tools, figure out how they work, turn ideas into working products — and write about what I learn along the way.";

export const about = {
  /** Homepage About preview. */
  preview:
    "I enjoy the process of turning ideas into working products — figuring out how things work, adapting to unfamiliar tools, solving problems, and learning through experimentation.",

  /** Lead paragraph at the top of the About page. */
  intro:
    "I'm a software developer and technical writer interested in building useful digital products and exploring emerging technology.",

  /** About page story, in sections. */
  story: [
    {
      title: "Building",
      paragraphs: [
        "Over the past five years, I've been building web applications and experimenting with different technologies, from frontend and full-stack development to AI-powered tools and Web3 ecosystems.",
        "I enjoy the process of turning ideas into working products — figuring out how things work, adapting to unfamiliar tools, solving problems, and learning through experimentation.",
      ],
    },
    {
      title: "Beyond code",
      paragraphs: [
        "Beyond development, I'm interested in writing, music, acting, and creative expression. I'm currently exploring music production and learning more about how technology continues to shape the way people work, create, and interact.",
      ],
    },
    {
      title: "Where I'm heading",
      paragraphs: [
        "My long-term goal is simple: build things people genuinely need, find useful problems worth solving, and continue developing the skills to turn ideas into meaningful products.",
      ],
    },
  ],

  /** Short closing line, set large. */
  signOff: "I'm always exploring, building, and adapting.",

  whatIDo: [
    {
      title: "Build",
      body: "Web applications and AI-powered tools — from idea to deployed product.",
    },
    {
      title: "Write",
      body: "Guides, reviews and explainers on technology, AI and crypto.",
    },
    {
      title: "Explore",
      body: "New tools and emerging technology, learned by experimenting with them.",
    },
  ],

  currentlyExploring: [
    "Music production",
    "AI agents and tool-calling workflows",
    "How technology shapes the way people work, create and interact",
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
