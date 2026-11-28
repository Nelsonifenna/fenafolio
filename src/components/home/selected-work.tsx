import { featuredProjects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { ProjectFeature } from "@/components/work/project-feature";

export function SelectedWork() {
  if (featuredProjects.length === 0) return null;

  return (
    <section aria-labelledby="work-title" className="container-page py-20 md:py-28">
      <SectionHeading
        id="work-title"
        index="01"
        label="Selected work"
        title="Products I've built and shipped."
        action={<TextLink href="/work">View all work</TextLink>}
      />

      <div className="-mt-2 border-b border-line md:-mt-6">
        {featuredProjects.map((project, i) => (
          <ProjectFeature key={project.slug} project={project} index={i} priority={i === 0} />
        ))}
      </div>
    </section>
  );
}
