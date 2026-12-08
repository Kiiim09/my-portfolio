import { ProjectCard } from "@/components/shared/project-card";
import { SectionHeader } from "@/components/shared/section-header";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20">

        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <SectionHeader
            label="Selected Projects"
            title="Applications I've worked on."
          />

          <p className="max-w-md leading-7 text-muted-foreground">
            Mobile applications involving e-commerce,
            enterprise workflows and community services.
          </p>

        </div>


        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              animationDelay={index * -2.25}
              title={project.title}
              subtitle={project.subtitle}
              description={project.description}
              technologies={project.technologies}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
