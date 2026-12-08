interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  label,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div>
      <p className="section-kicker mb-4">{label}</p>

      <h2 className="max-w-2xl text-3xl font-semibold tracking-[-.04em] text-white md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
