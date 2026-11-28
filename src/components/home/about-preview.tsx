import { about } from "@/data/about";
import { ButtonLink } from "@/components/ui/button-link";

export function AboutPreview() {
  return (
    <section aria-labelledby="about-title" className="container-page py-20 md:py-28">
      <div className="grid gap-10 border-t border-ink pt-4 md:grid-cols-12">
        <div className="flex items-center gap-4 md:col-span-4 md:items-start">
          <span className="eyebrow text-ink">04</span>
          <h2 id="about-title" className="eyebrow">
            About
          </h2>
        </div>
        <div className="md:col-span-8">
          <p className="font-serif text-[clamp(1.625rem,1.2rem+1.6vw,2.5rem)] leading-[1.25] tracking-tight text-pretty">
            {about.preview}
          </p>
          <div className="mt-10">
            <ButtonLink href="/about" variant="secondary">
              More about me
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
