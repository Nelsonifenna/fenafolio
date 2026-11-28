import { writing, writingTypes } from "@/data/writing";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { WritingIndex } from "@/components/writing/writing-index";

export const metadata = pageMetadata({
  title: "Writing",
  description:
    "Technical articles, tutorials, research notes and documentation on software, AI and Web3 by Ifenna Nelson Agada.",
  path: "/writing",
});

export default function WritingPage() {
  return (
    <div className="pb-24 md:pb-32">
      <PageHeader
        label="Writing"
        title="Notes on software, AI and Web3."
        intro="Technical articles, tutorials, research summaries and documentation samples. Writing is how I make sure I understand something — and how I try to help others do the same."
      />
      <div className="container-page">
        <WritingIndex entries={writing} types={writingTypes} />
      </div>
    </div>
  );
}
