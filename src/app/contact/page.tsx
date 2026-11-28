import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { EmailLink } from "@/components/contact/email-link";
import { ContactForm } from "@/components/contact/contact-form";
import { SocialLinks } from "@/components/social-links";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Ifenna Nelson Agada about software, technical writing, AI or Web3 work.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="pb-24 md:pb-32">
      <PageHeader
        label="Contact"
        title="Let's talk."
        intro="Whether you're hiring, collaborating, or just want to compare notes on software, AI or Web3 — I'd be glad to hear from you. Email is the most reliable way to reach me."
      />

      <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <section aria-labelledby="direct-title">
            <h2 id="direct-title" className="eyebrow">
              Email
            </h2>
            <div className="mt-4 text-2xl md:text-3xl">
              <EmailLink />
            </div>
          </section>

          <section aria-labelledby="profiles-title" className="mt-14">
            <h2 id="profiles-title" className="eyebrow mb-4">
              Profiles
            </h2>
            <SocialLinks />
          </section>
        </div>

        <section
          aria-labelledby="form-title"
          className="border-t border-ink pt-6 lg:col-span-6 lg:col-start-7"
        >
          <h2 id="form-title" className="font-serif text-3xl font-normal tracking-tight">
            Send a message
          </h2>
          <p className="mt-3 mb-10 max-w-md text-sm leading-relaxed text-muted">
            The form below drafts an email in your own mail app. There&apos;s no
            server behind it, so nothing you type is stored here.
          </p>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
