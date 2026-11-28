import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";
import { EmailLink } from "@/components/contact/email-link";
import { SocialLinks } from "@/components/social-links";

export function ContactCta() {
  return (
    <section
      aria-labelledby="contact-title"
      className="bg-ink py-20 text-paper md:py-28 [&_.eyebrow]:text-paper/60"
    >
      <div className="container-page grid gap-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow">05 — Contact</p>
          <h2
            id="contact-title"
            className="mt-6 font-serif text-title font-normal text-balance"
          >
            Have a project, role or idea worth discussing?
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-paper/75">
            I&apos;m interested in building useful products, writing about
            technology, and talking with people exploring the same ideas.
          </p>
          <div className="mt-10 text-2xl md:text-3xl [&_.text-muted]:text-paper/60">
            <EmailLink />
          </div>
          <div className="mt-10">
            <ButtonLink
              href={site.email ? `mailto:${site.email}` : "/contact"}
              className="bg-paper! text-ink! hover:bg-accent-soft!"
            >
              {site.email ? "Send an email" : "Go to contact page"}
            </ButtonLink>
          </div>
        </div>
        <div className="md:col-span-4 md:col-start-9 md:pt-14 [&_a:hover]:text-accent-soft! [&_.border-line]:border-paper/15 [&_.text-ink-soft]:text-paper/85 [&_.text-muted]:text-paper/60">
          <p className="eyebrow mb-4">Profiles</p>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
