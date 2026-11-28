import type { Project } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS
 * ─────────────────────────────────────────────────────────────
 *
 * Every entry below is a PLACEHOLDER. Replace them with your real work.
 *
 * To add a project:
 *  1. Copy an entry and give it a unique `slug`.
 *  2. Fill in title, summary, category and stack.
 *  3. Optional: drop a screenshot into /public/projects/ and set
 *     `thumbnail: { src: "/projects/your-image.png", alt: "..." }`.
 *  4. Optional: add `liveUrl` / `repoUrl`. Leave them out until real.
 *  5. Optional: add a `caseStudy` object to generate /work/<slug>.
 *  6. Remove `placeholder: true`.
 *
 * Projects appear in the order listed here. Set `featured: true` to show
 * a project in the homepage "Selected work" section (first 3 are shown).
 */
export const projects: Project[] = [
  {
    slug: "sample-case-study",
    title: "Project One",
    summary:
      "Placeholder — a one or two sentence summary of what the project is, who it is for, and the outcome it produced.",
    category: "Software",
    year: "Year",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    featured: true,
    placeholder: true,
    // This placeholder demonstrates the case study template at
    // /work/sample-case-study. Replace each section with real detail,
    // or delete sections you don't need — they hide automatically.
    caseStudy: {
      overview:
        "Placeholder — a short paragraph introducing the project: what it is, the context it was built in, and why it matters.",
      problem:
        "Placeholder — describe the problem or opportunity. What was difficult, missing or broken before this project existed?",
      goals: [
        "Placeholder goal — what success looked like",
        "Placeholder goal — a constraint you had to respect",
        "Placeholder goal — who needed to benefit",
      ],
      role: "Placeholder — your role and responsibilities, and who you worked with.",
      approach:
        "Placeholder — the overall strategy. Why this architecture, these tools, this sequence of work?",
      process: [
        {
          title: "Research",
          body: "Placeholder — what you learned before building.",
        },
        {
          title: "Build",
          body: "Placeholder — how the implementation came together.",
        },
        {
          title: "Iterate",
          body: "Placeholder — feedback, testing and refinement.",
        },
      ],
      challenges: [
        "Placeholder — a technical or product challenge you faced",
        "Placeholder — another notable constraint or obstacle",
      ],
      solutions: [
        "Placeholder — how you solved the first challenge",
        "Placeholder — how you handled the second",
      ],
      screenshots: [],
      takeaways: [
        "Placeholder — something you learned",
        "Placeholder — what you would do differently next time",
      ],
    },
  },
  {
    slug: "project-two",
    title: "Project Two",
    summary:
      "Placeholder — an AI or research project. Describe the question you explored, the method, and what you found.",
    category: "AI & Research",
    year: "Year",
    stack: ["Python", "PyTorch", "Jupyter"],
    featured: true,
    placeholder: true,
  },
  {
    slug: "project-three",
    title: "Project Three",
    summary:
      "Placeholder — a Web3 or blockchain project. Describe the protocol, contract or tool and the problem it addresses.",
    category: "Web3",
    year: "Year",
    stack: ["Solidity", "Foundry", "ethers.js"],
    featured: true,
    placeholder: true,
  },
  {
    slug: "project-four",
    title: "Project Four",
    summary:
      "Placeholder — a documentation or developer-education project, such as docs you wrote or a learning resource you built.",
    category: "Technical Writing",
    year: "Year",
    stack: ["Markdown", "Docusaurus"],
    placeholder: true,
  },
  {
    slug: "project-five",
    title: "Project Five",
    summary:
      "Placeholder — an open-source contribution or library. Describe what it does and your part in it.",
    category: "Open Source",
    year: "Year",
    stack: ["TypeScript", "Node.js"],
    placeholder: true,
  },
  {
    slug: "project-six",
    title: "Project Six",
    summary:
      "Placeholder — a smaller tool, experiment or side project that shows range or curiosity.",
    category: "Software",
    year: "Year",
    stack: ["React", "Tailwind CSS"],
    placeholder: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

export const projectCategories = Array.from(
  new Set(projects.map((p) => p.category)),
);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Projects that have a case study page at /work/[slug]. */
export const caseStudyProjects = projects.filter((p) => p.caseStudy);
