import { focusAreas, focusStatement } from "@/data/about";
import { SectionHeading } from "@/components/ui/section-heading";

export function FocusAreas() {
  return (
    <section
      aria-labelledby="focus-title"
      className="border-y border-line bg-paper-deep py-20 md:py-28"
    >
      <div className="container-page">
        <SectionHeading
          id="focus-title"
          index="02"
          label="Areas of focus"
          title="Four disciplines, one practice."
        />

        <p className="-mt-4 mb-14 max-w-2xl text-lg leading-relaxed text-ink-soft text-pretty md:mb-20">
          {focusStatement}
        </p>

        <ol className="grid border-t border-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area) => (
            <li
              key={area.index}
              className="group flex flex-col border-b border-line-strong py-8 sm:px-6 sm:odd:border-r sm:odd:pl-0 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <span className="font-serif text-5xl text-line-strong transition-colors duration-500 group-hover:text-accent">
                {area.index}
              </span>
              <h3 className="mt-8 text-lg font-medium">{area.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{area.description}</p>
              <ul className="mt-6 flex flex-col gap-1.5 pt-2">
                {area.topics.map((topic) => (
                  <li key={topic} className="font-mono text-xs text-muted">
                    — {topic}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
