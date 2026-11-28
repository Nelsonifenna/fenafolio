import { featuredWriting } from "@/data/writing";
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
        title="Articles, tutorials and research notes."
        action={<TextLink href="/writing">All writing</TextLink>}
      />
      <div className="border-t border-line">
        {featuredWriting.map((entry) => (
          <WritingRow key={entry.id} entry={entry} />
        ))}
      </div>
    </section>
  );
}
