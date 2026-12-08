
export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20">

        <div className="mb-12">
          <p className="section-kicker mb-4">Education</p>

          <h2 className="text-3xl font-semibold tracking-[-.04em] text-white md:text-5xl">
            My academic background.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <div className="aurora-card group rounded-2xl border border-border bg-card/65 p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/50">
            <p className="mb-4 text-sm font-medium text-primary">
              Oct 2022 – Oct 2026
            </p>

            <h3 className="mb-2 text-xl font-semibold tracking-[-.02em] text-white">
              Bachelor of Computer Science (Mobile Computing)
            </h3>

            <p className="mb-4 font-medium text-slate-200">
              Universiti Malaysia Terengganu (UMT)
            </p>

            <ul className="mb-4 list-inside list-disc space-y-1 text-justify text-sm leading-7 text-muted-foreground">
              <li>
                Relevant coursework: Mobile Application Development, Database
                Systems, Software Engineering, and Data Structures
              </li>
              <li>
                Academic projects using Flutter, Dart, Java, HTML, SQL, and
                Python
              </li>
            </ul>

            <p className="text-sm font-medium text-muted-foreground">
              Graduated October 2026 · CGPA: 3.19
            </p>
          </div>

          <div className="aurora-card aurora-card-delay group rounded-2xl border border-border bg-card/65 p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/50">
            <p className="mb-4 text-sm font-medium text-primary">
              Graduated August 2022
            </p>

            <h3 className="mb-2 text-xl font-semibold tracking-[-.02em] text-white">
              Diploma of Information Technology (Digital Technology)
            </h3>

            <p className="mb-4 font-medium text-slate-200">
              Politeknik Ungku Omar (PUO)
            </p>

            <ul className="mb-4 list-inside list-disc space-y-1 text-justify text-sm leading-7 text-muted-foreground">
              <li>
                Strong foundation in programming, web development, and database
                management
              </li>
              <li>Completed projects using Java, PHP, HTML, and SQL</li>
            </ul>

            <p className="text-sm font-medium text-muted-foreground">
              CGPA: 3.80
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
