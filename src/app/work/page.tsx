import { projectCategories, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectGrid } from "@/components/work/project-grid";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Selected software, AI research, Web3 and technical writing projects by Ifenna Nelson Agada.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="pb-24 md:pb-32">
      <PageHeader
        label="Work"
        title="Projects across software, research and Web3."
        intro="A selection of things I've built, contributed to, or written. Projects with a case study open into a full write-up of the problem, approach and outcome."
      />
      <div className="container-page">
        <ProjectGrid projects={projects} categories={projectCategories} />
      </div>
    </div>
  );
}
