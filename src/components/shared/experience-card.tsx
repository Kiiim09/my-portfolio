interface ExperienceCardProps {
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
}

export function ExperienceCard({
  role,
  company,
  period,
  type,
  description,
}: ExperienceCardProps) {
  return (
    <div className="aurora-card group grid gap-6 rounded-2xl border border-border bg-card/60 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card/90 md:grid-cols-[220px_1fr]">
      <div className="border-b border-border pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
        <p className="font-mono text-sm font-medium text-primary">
          {period}
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          {type}
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold tracking-[-.02em] text-white">
          {role}
        </h3>

        <p className="mt-1 text-muted-foreground">
          {company}
        </p>

        <p className="mt-5 max-w-3xl text-justify leading-7 text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
