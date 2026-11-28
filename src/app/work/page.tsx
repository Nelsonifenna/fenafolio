import { projectTags, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectGrid } from "@/components/work/project-grid";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Projects by Ifenna Nelson Agada: FenaDaily, FenaFilter, FenaProof and Fena Research Agent — web applications, AI tools and digital publishing.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="pb-24 md:pb-32">
      <PageHeader
        label="Work"
        title="Things I've built."
        intro="Web applications, AI tools and a digital publication — each one a way of learning by building. Every project lists its current status; case studies cover what it does and the part I played."
      />
      <div className="container-page">
        <ProjectGrid projects={projects} tags={projectTags} />
      </div>
    </div>
  );
}
