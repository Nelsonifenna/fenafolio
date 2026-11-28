import type { ReactNode } from "react";
import { about, focusAreas, skills, skillsArePlaceholder } from "@/data/about";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { Portrait } from "@/components/portrait";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About Ifenna Nelson Agada — software developer and technical writer working across AI and Web3.",
  path: "/about",
});

const isPlaceholder = (text: string) => text.startsWith("[Placeholder]");
const stripMarker = (text: string) => text.replace(/^\[Placeholder\]\s*/, "");

/** A labelled block in the About page's main column. */
function Block({
  label,
  title,
  badge,
  children,
}: {
  label: string;
  title: string;
  badge?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-16">
      <div className="md:col-span-4">
        <p className="eyebrow">{label}</p>
        <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight">{title}</h2>
        {badge && <PlaceholderBadge className="mt-4" label="Sample content" />}
      </div>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  const backgroundIsPlaceholder = about.background.some(isPlaceholder);
  const exploringIsPlaceholder = about.currentlyExploring.some(isPlaceholder);

  return (
    <div className="pb-24 md:pb-32">
      <PageHeader label="About" title={site.name} intro={about.intro}>
        <p className="eyebrow mt-6">{site.role}</p>
      </PageHeader>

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
                  <dd className="truncate">
                    {site.email ? (
                      <a href={`mailto:${site.email}`} className="link-underline">
                        {site.email}
                      </a>
                    ) : (
                      <span className="text-muted">To be added</span>
                    )}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-line py-3">
                  <dt className="text-muted">Focus</dt>
                  <dd className="text-right">Software · Writing · AI · Web3</dd>
                </div>
              </dl>
            </div>
          </aside>

          {/* Main column */}
          <div className="lg:col-span-8">
            <Block label="01" title="Background" badge={backgroundIsPlaceholder}>
              <div className="flex max-w-prose flex-col gap-5 text-lg leading-relaxed text-ink-soft">
                {about.background.map((p) => (
                  <p key={p} className={isPlaceholder(p) ? "text-muted italic" : ""}>
                    {stripMarker(p)}
                  </p>
                ))}
              </div>
            </Block>

            <Block label="02" title="What I do">
              <ul className="grid gap-8 sm:grid-cols-3">
                {about.whatIDo.map((item) => (
                  <li key={item.title}>
                    <h3 className="text-base font-medium">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{item.body}</p>
                  </li>
                ))}
              </ul>
            </Block>

            <Block label="03" title="Areas of interest">
              <ul className="border-t border-line">
                {focusAreas.map((area) => (
                  <li
                    key={area.index}
                    className="grid gap-2 border-b border-line py-5 sm:grid-cols-[3rem_1fr] sm:gap-6"
                  >
                    <span className="eyebrow pt-1">{area.index}</span>
                    <div>
                      <h3 className="font-medium">{area.title}</h3>
                      <p className="mt-1 leading-relaxed text-ink-soft">{area.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Block>

            <Block label="04" title="Technologies" badge={skillsArePlaceholder}>
              <dl className="border-t border-line">
                {skills.map((group) => (
                  <div
                    key={group.label}
                    className="grid gap-2 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
                  >
                    <dt className="eyebrow pt-0.5">{group.label}</dt>
                    <dd className="flex flex-wrap gap-x-5 gap-y-1">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className={isPlaceholder(item) ? "text-muted italic" : ""}
                        >
                          {stripMarker(item)}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block label="05" title="Currently exploring" badge={exploringIsPlaceholder}>
              <ul className="flex flex-col gap-3 text-lg">
                {about.currentlyExploring.map((item) => (
                  <li
                    key={item}
                    className={`flex gap-4 ${isPlaceholder(item) ? "text-muted italic" : ""}`}
                  >
                    <span aria-hidden className="text-accent not-italic">
                      →
                    </span>
                    {stripMarker(item)}
                  </li>
                ))}
              </ul>
            </Block>

            <Block label="06" title="Values">
              <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {about.values.map((v) => (
                  <li key={v.title} className="border-l border-accent pl-5">
                    <h3 className="font-serif text-xl">{v.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{v.body}</p>
                  </li>
                ))}
              </ul>
            </Block>

            <section className="border-t border-ink pt-12 md:pt-16">
              <h2 className="max-w-xl font-serif text-title font-normal text-balance">
                Let&apos;s work on something together.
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
