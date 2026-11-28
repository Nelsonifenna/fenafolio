import { featuredProjects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { ProjectCard } from "@/components/work/project-card";

export function SelectedWork() {
  const [lead, ...rest] = featuredProjects;
  if (!lead) return null;

  return (
    <section aria-labelledby="work-title" className="container-page py-20 md:py-28">
      <SectionHeading
        id="work-title"
        index="01"
        label="Selected work"
        title="Things I've built, studied and shipped."
        action={<TextLink href="/work">View all work</TextLink>}
      />

      <div className="flex flex-col gap-16 md:gap-24">
        <ProjectCard project={lead} size="large" />
        {rest.length > 0 && (
          <div className="grid gap-16 md:grid-cols-2 md:gap-10">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
