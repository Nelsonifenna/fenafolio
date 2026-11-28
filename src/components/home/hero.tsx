import { hero, site } from "@/data/site";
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
  return (
    <section aria-labelledby="hero-title" className="container-page pt-12 pb-20 md:pt-20 md:pb-28">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-8 lg:col-span-8">
          <div className="flex animate-rise flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-sm font-medium">{site.name}</p>
            <span aria-hidden className="hidden h-px w-8 bg-line-strong sm:block" />
            <p className="eyebrow">{hero.eyebrow}</p>
          </div>

          <h1
            id="hero-title"
            className="mt-8 animate-rise font-serif text-display font-normal text-balance [animation-delay:80ms] md:mt-10"
          >
            <Headline />
          </h1>

          <p className="mt-8 max-w-xl animate-rise text-lg leading-relaxed text-ink-soft text-pretty [animation-delay:160ms] md:mt-10 md:text-xl md:leading-relaxed">
            {hero.intro}
          </p>

          <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <ButtonLink href="/work">Explore my work</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </div>

          {site.availability.show && (
            <p className="mt-8 flex items-center gap-2 text-sm text-ink-soft">
              <span aria-hidden className="size-2 rounded-full bg-accent" />
              {site.availability.label}
            </p>
          )}
        </div>

        <div className="animate-rise [animation-delay:200ms] md:col-span-4 md:pt-4">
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
