import { ArrowUpRight } from "lucide-react";
import { featuredWriting, publicationLink } from "@/data/writing";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { WritingRow } from "@/components/writing/writing-row";

export function SelectedWriting() {
  if (featuredWriting.length === 0) return null;
  return (
    <section aria-labelledby="writing-title" className="container-page py-20 md:py-28">
      <SectionHeading
        id="writing-title"
        index="03"
        label="Selected writing"
        title="Guides and reviews on tech, AI and crypto."
        action={<TextLink href="/writing">All writing</TextLink>}
      />
      <div className="border-t border-line">
        {featuredWriting.map((entry) => (
          <WritingRow key={entry.id} entry={entry} />
        ))}
      </div>
      <a
        href={publicationLink.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-8 inline-flex items-center gap-2 text-sm font-medium"
      >
        <span className="link-underline pb-0.5">{publicationLink.label}</span>
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </section>
  );
}
