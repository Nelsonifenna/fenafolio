import { hero, site, socials } from "@/data/site";
import { focusAreas } from "@/data/about";
import { ButtonLink } from "@/components/ui/button-link";
import { Portrait } from "@/components/portrait";

/** Splits the headline so the emphasis phrase can be styled. */
function Headline() {
  const { headline, headlineEmphasis } = hero;
  const at = headlineEmphasis ? headline.indexOf(headlineEmphasis) : -1;
  if (at < 0) return <>{headline}</>;
  return (
    <>
      {headline.slice(0, at)}
      <em className="text-accent">{headlineEmphasis}</em>
      {headline.slice(at + headlineEmphasis.length)}
    </>
  );
}

export function Hero() {
  const quickLinks = socials.filter((s) => s.label === "GitHub" || s.label === "LinkedIn");

  return (
    <section aria-labelledby="hero-title" className="container-page pt-12 pb-20 md:pt-20 md:pb-28">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-8">
          <p className="eyebrow animate-rise">{site.role}</p>

          <h1
            id="hero-title"
            className="mt-6 animate-rise font-serif text-display font-normal text-balance [animation-delay:60ms]"
          >
            {site.name}
          </h1>

          <p className="mt-8 max-w-2xl animate-rise font-serif text-[clamp(1.5rem,1.15rem+1.3vw,2.25rem)] leading-[1.25] tracking-tight text-ink text-pretty [animation-delay:120ms] md:mt-10">
            <Headline />
          </p>

          <p className="mt-6 max-w-xl animate-rise leading-relaxed text-ink-soft text-pretty [animation-delay:180ms] md:text-lg md:leading-relaxed">
            {hero.intro}
          </p>

          <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:items-center">
            <ButtonLink href="/work">Explore my work</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </div>

          <ul className="mt-8 flex animate-rise flex-wrap gap-x-6 gap-y-2 text-sm [animation-delay:300ms]">
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="link-underline text-ink-soft hover:text-ink">
                  {site.email}
                </a>
              </li>
            )}
            {quickLinks.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-ink-soft hover:text-ink"
                >
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>

          {site.availability.show && (
            <p className="mt-8 flex max-w-xl animate-rise items-start gap-3 text-sm leading-relaxed text-ink-soft [animation-delay:360ms]">
              <span aria-hidden className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-accent" />
              {site.availability.label}
            </p>
          )}
        </div>

        <div className="animate-rise [animation-delay:200ms] md:col-span-4 md:pt-2">
          <Portrait priority className="mx-auto max-w-xs md:max-w-none" />
        </div>
      </div>

      {/* Index of disciplines — links the hero to the focus section. */}
      <ol className="mt-16 grid grid-cols-2 border-t border-line md:mt-24 md:grid-cols-4">
        {focusAreas.map((area, i) => (
          <li
            key={area.index}
            className={`border-b border-line py-4 md:border-b-0 md:py-5 ${
              i % 2 === 0 ? "pr-4" : "border-l pl-4"
            } md:border-l md:px-5 md:first:border-l-0 md:first:pl-0`}
          >
            <span className="eyebrow block">{area.index}</span>
            <span className="mt-1 block text-sm font-medium md:text-base">{area.title}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
