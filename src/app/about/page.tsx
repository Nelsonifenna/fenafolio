import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { about, skills } from "@/data/about";
import { site, socials } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Portrait } from "@/components/portrait";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About Nelson J Fena — a software developer and technical writer building digital products and exploring AI, Web3 and emerging technology.",
  path: "/about",
});

/** A labelled block in the About page's main column. */
function Block({
  label,
  title,
  wide = false,
  children,
}: {
  label: string;
  title: string;
  /** Stack the heading above full-width content instead of side by side. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={`grid gap-6 border-t border-line py-12 md:py-16 ${
        wide ? "" : "md:grid-cols-12 md:gap-10"
      }`}
    >
      <div className={wide ? "flex items-baseline gap-4" : "md:col-span-4"}>
        <p className="eyebrow">{label}</p>
        <h2 className={`font-serif text-3xl font-normal tracking-tight ${wide ? "" : "mt-3"}`}>
          {title}
        </h2>
      </div>
      <div className={wide ? "" : "md:col-span-8"}>{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="pb-24 md:pb-32">
      <PageHeader label="About" title={`Hi, I'm ${site.name.split(" ")[0]}.`} intro={about.intro} />

      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Portrait className="max-w-sm" />
              <dl className="mt-8 max-w-sm border-t border-line text-sm">
                {site.location && (
                  <div className="flex justify-between gap-4 border-b border-line py-3">
                    <dt className="text-muted">Location</dt>
                    <dd>{site.location}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 border-b border-line py-3">
                  <dt className="text-muted">Email</dt>
                  <dd className="min-w-0 truncate">
                    <a href={`mailto:${site.email}`} className="link-underline">
                      {site.email}
                    </a>
                  </dd>
                </div>
                {socials.map((s) => (
                  <div key={s.label} className="flex justify-between gap-4 border-b border-line py-3">
                    <dt className="text-muted">{s.label}</dt>
                    <dd>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 hover:text-accent"
                      >
                        {s.handle ?? s.label}
                        <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.75} />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          {/* Main column */}
          <div className="lg:col-span-8">
            {about.story.map((section, i) => (
              <Block key={section.title} label={String(i + 1).padStart(2, "0")} title={section.title}>
                <div className="flex max-w-prose flex-col gap-5 text-lg leading-relaxed text-ink-soft">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Block>
            ))}

            <p className="border-t border-line py-12 font-serif text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] leading-tight tracking-tight text-balance md:py-16">
              <span className="text-accent italic">{about.signOff}</span>
            </p>

            <Block label="04" title="What I do">
              <ul className="grid gap-8 sm:grid-cols-3">
                {about.whatIDo.map((item) => (
                  <li key={item.title}>
                    <h3 className="text-base font-medium">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{item.body}</p>
                  </li>
                ))}
              </ul>
            </Block>

            <Block label="05" title="Currently exploring">
              <ul className="flex flex-col gap-3 text-lg">
                {about.currentlyExploring.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span aria-hidden className="text-accent">
                      →
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Block>

            <Block label="06" title="Technologies & skills" wide>
              <p className="-mt-2 mb-8 max-w-prose leading-relaxed text-ink-soft">
                The tools and areas I work with, grouped by where they fit. Some I use
                every day; others, like Web3, are areas I research and explore.
              </p>
              <dl className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
                {skills.map((group) => (
                  <div key={group.label} className="border-b border-line py-5">
                    <dt className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <span className="text-sm font-medium">{group.label}</span>
                      {group.note && (
                        <span className="font-mono text-[0.6875rem] tracking-wide text-accent">
                          {group.note}
                        </span>
                      )}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {group.items.join(" · ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </Block>

            <section className="border-t border-ink pt-12 md:pt-16">
              <h2 className="max-w-xl font-serif text-title font-normal text-balance">
                Let&apos;s build something useful.
              </h2>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact">Get in touch</ButtonLink>
                <ButtonLink href="/work" variant="secondary">
                  See my work
                </ButtonLink>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
