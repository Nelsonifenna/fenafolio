# Ifenna Nelson Agada — Portfolio

Personal portfolio site built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

## Editing content

All content lives in `src/data/`, so you shouldn't need to touch components:

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Name, role, hero copy, email, location, portrait, navigation, social links |
| `src/data/projects.ts` | Projects, featured projects, case studies |
| `src/data/writing.ts` | Articles, tutorials, research, docs samples |
| `src/data/about.ts` | Focus areas, About page copy, skills, values |
| `src/data/types.ts` | Type definitions for all of the above |

Conventions:

- **Empty values are fine.** An empty `email`, social `url`, `liveUrl` or `repoUrl` shows as "to be added" or "pending", never as a broken link.
- **`placeholder: true`** labels an entry as sample content. Remove it when the entry is real.
- **`[Placeholder]`** at the start of an About-page string shows it in muted italics with a "Sample content" badge.
- **Images:** put files in `public/` (e.g. `public/projects/app.png`) and reference them as `/projects/app.png`. Until then, a designed fallback is shown.
- **Case studies:** add a `caseStudy` object to a project to create `/work/<slug>`. Sections you leave out are hidden. Keep at least one project with a case study (Cache Components requires one static path for that route).

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project**, import the repo and keep the defaults (framework: Next.js).
3. Deploy. You'll get a URL like `your-project.vercel.app`.

Canonical URLs, Open Graph and the sitemap use Vercel's production URL automatically. When you connect a custom domain, set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in the Vercel project's environment variables and redeploy.
