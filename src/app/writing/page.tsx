import { ArrowUpRight } from "lucide-react";
import { publicationLink, writing, writingCategories } from "@/data/writing";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { WritingIndex } from "@/components/writing/writing-index";

export const metadata = pageMetadata({
  title: "Writing",
  description:
    "Guides and reviews on technology, AI and crypto by Nelson J Fena, published on FenaDaily.",
  path: "/writing",
});

export default function WritingPage() {
  return (
    <div className="pb-24 md:pb-32">
      <PageHeader
        label="Writing"
        title="Guides and reviews on tech, AI and crypto."
        intro={
          <>
            I write for{" "}
            <a
              href={publicationLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
            >
              FenaDaily
            </a>

            , the publication I built. These are a few of my articles, mostly practical
            guides and reviews. Each one opens on FenaDaily in a new tab.
          </>
        }
      />
      <div className="container-page">
        <WritingIndex entries={writing} categories={writingCategories} />
        <a
          href={publicationLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex items-center gap-2 text-sm font-medium"
        >
          <span className="link-underline pb-0.5">{publicationLink.label}</span>
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
