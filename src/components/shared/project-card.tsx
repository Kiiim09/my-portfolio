import { Smartphone } from "lucide-react";

interface ProjectCardProps {
  animationDelay: number;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
}
export function ProjectCard({
  animationDelay,
  title,
  subtitle,
  description,
  technologies,
}: ProjectCardProps) {
  return (
    <article
      className="aurora-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/70 p-7 text-card-foreground transition duration-300 hover:-translate-y-1 hover:border-primary/55 hover:shadow-[0_20px_55px_rgba(0,0,0,.2)]"
      style={{ animationDelay: `${animationDelay}s` }}
    >
      <div className="project-card-glow pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-primary/10 blur-2xl" />
      <div className="relative mb-7 flex items-center gap-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary"><Smartphone size={18} /></span>
        <div>
          <h3 className="text-2xl font-semibold tracking-[-.03em] text-white">{title}</h3>
          <p className="mt-1 text-sm font-medium text-primary">{subtitle}</p>
        </div>
      </div>

      <p className="relative mb-8 flex-1 leading-7 text-muted-foreground">
        {description}
      </p>

      <div className="relative flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-lg border border-primary/10 bg-primary/8 px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/15"
          >
            {technology}
          </span>
        ))}
      </div>
    </article>
  );
}
