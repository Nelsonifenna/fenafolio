import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { caseStudyProjects, getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { ProjectThumbnail } from "@/components/work/project-thumbnail";
import { ProjectLinks } from "@/components/work/project-links";
import { ButtonLink } from "@/components/ui/button-link";
import { Status } from "@/components/ui/status";

/**
 * Only projects with a `caseStudy` get a page; any other slug 404s.
 * Cache Components requires at least one entry here, so keep at least one
 * project with a case study.
 */
export function generateStaticParams() {
  return caseStudyProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    ...pageMetadata({
      title: project.title,
      description: project.summary,
      path: `/work/${project.slug}`,
    }),
    // Keep sample case studies out of search results.
    ...(project.placeholder && { robots: { index: false, follow: true } }),
  };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-14">
      <h2 className="eyebrow pt-1.5 md:col-span-3">{title}</h2>
      <div className="max-w-prose text-lg leading-relaxed text-ink-soft md:col-span-9">
        {children}
      </div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden className="text-accent">
            —
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.caseStudy) notFound();

  const cs = project.caseStudy;

  return (
    <article className="pb-24 md:pb-32">
      {project.placeholder && (
        <div className="border-b border-dashed border-line-strong bg-accent-soft/50">
          <p className="container-page py-3 text-sm text-ink-soft">
            <strong className="font-medium text-ink">Template preview.</strong> This
            case study is placeholder content showing the layout. Replace it in{" "}
            <code className="font-mono text-xs">src/data/projects.ts</code>.
          </p>
        </div>
      )}

      <header className="container-page pt-12 md:pt-20">
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
        >
          <ArrowLeft
            aria-hidden
            className="size-4 transition-transform group-hover:-translate-x-0.5"
            strokeWidth={1.75}
          />
          All work
        </Link>

        <p className="eyebrow mt-10">Case study · {project.category}</p>
        <h1 className="mt-5 max-w-4xl font-serif text-display font-normal text-balance">
          {project.title}
        </h1>
        {project.subtitle && <p className="mt-3 text-muted">{project.subtitle}</p>}
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink-soft text-pretty">
          {project.summary}
        </p>

        <dl className="mt-12 grid border-t border-line sm:grid-cols-[1fr_1fr] md:grid-cols-[1fr_1.2fr_2fr]">
          <div className="border-b border-line py-4 pr-4 md:border-b-0">
            <dt className="eyebrow">Status</dt>
            <dd className="mt-2">
              <Status status={project.status} />
            </dd>
          </div>
          <div className="border-b border-line py-4 pr-4 md:border-b-0">
            <dt className="eyebrow">Category</dt>
            <dd className="mt-1 text-sm">{project.category}</dd>
          </div>
          <div className="border-b border-line py-4 pr-4 sm:col-span-2 md:col-span-1 md:border-b-0">
            <dt className="eyebrow">Stack</dt>
            <dd className="mt-1 text-sm">{project.stack.join(", ")}</dd>
          </div>
        </dl>
        <div className="border-y border-line py-4">
          <ProjectLinks project={project} />
        </div>
      </header>

      <div className="container-page mt-12 md:mt-16">
        <ProjectThumbnail
          project={project}
          priority
          sizes="(min-width: 84rem) 80rem, 100vw"
          className="aspect-[16/9]!"
        />
      </div>

      <div className="container-page mt-12 md:mt-20">
        {cs.overview && (
          <Section title="Overview">
            <p>{cs.overview}</p>
          </Section>
        )}
        {cs.problem && (
          <Section title="The problem">
            <p>{cs.problem}</p>
          </Section>
        )}
        {cs.motivation && (
          <Section title="Why I built it">
            <p>{cs.motivation}</p>
          </Section>
        )}
        {cs.features && cs.features.length > 0 && (
          <Section title="What it does">
            <List items={cs.features} />
          </Section>
        )}
        {cs.goals && cs.goals.length > 0 && (
          <Section title="Goals">
            <List items={cs.goals} />
          </Section>
        )}
        {cs.role && (
          <Section title="My role">
            <p>{cs.role}</p>
          </Section>
        )}
        {cs.approach && (
          <Section title="Approach">
            <p>{cs.approach}</p>
          </Section>
        )}
        <Section title="Technology">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </Section>
        {cs.process && cs.process.length > 0 && (
          <Section title="Process">
            <ol className="flex flex-col gap-8">
              {cs.process.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_1fr]">
                  <span className="font-mono text-sm text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-medium text-ink">{step.title}</h3>
                    <p className="mt-1">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        )}
        {cs.challenges && cs.challenges.length > 0 && (
          <Section title="Challenges">
            <List items={cs.challenges} />
          </Section>
        )}
        {cs.solutions && cs.solutions.length > 0 && (
          <Section title="Solutions">
            <List items={cs.solutions} />
          </Section>
        )}
        {cs.screenshots && cs.screenshots.length > 0 && (
          <section className="border-t border-line py-10 md:py-14">
            <h2 className="eyebrow mb-8">Screenshots</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {cs.screenshots.map((shot) => (
                <figure key={shot.src}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-paper-deep">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(min-width: 48rem) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {shot.caption && (
                    <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}
        {cs.takeaways && cs.takeaways.length > 0 && (
          <Section title="Key takeaways">
            <List items={cs.takeaways} />
          </Section>
        )}

        <footer className="flex flex-col gap-3 border-t border-ink pt-10 sm:flex-row">
          <ButtonLink href="/work" variant="secondary">
            Back to all work
          </ButtonLink>
          <ButtonLink href="/contact">Discuss a project</ButtonLink>
        </footer>
      </div>
    </article>
  );
}
