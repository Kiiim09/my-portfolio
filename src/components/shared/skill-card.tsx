interface SkillCardProps {
  title: string;
  skills: string[];
}

export function SkillCard({
  title,
  skills,
}: SkillCardProps) {
  return (
    <div className="aurora-card group rounded-2xl border border-border bg-card/65 p-6 text-card-foreground transition duration-300 hover:-translate-y-1 hover:border-primary/45 hover:bg-card">
      <h3 className="mb-5 text-lg font-semibold text-white">
        {title}
      </h3>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-primary/15 bg-primary/8 px-3 py-1.5 text-sm font-medium text-primary transition-colors group-hover:border-primary/30 hover:bg-primary/15"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
