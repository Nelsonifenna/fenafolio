import { projectTags, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectGrid } from "@/components/work/project-grid";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Web apps, AI tools and publishing projects by Nelson J Fena, including FenaDaily, FenaFilter, FenaProof and Fena Research Agent.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="pb-24 md:pb-32">
      <PageHeader
        label="Work"
        title="Things I've built."
        intro="These are the web apps, AI tools and publishing projects I've worked on. Each one shows its current status, and the case studies go into what it does and the parts I built."
      />
      <div className="container-page">
        <ProjectGrid projects={projects} tags={projectTags} />
      </div>
    </div>
  );
}
