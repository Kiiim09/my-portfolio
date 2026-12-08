export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20">

        <div className="aurora-card aurora-card-strong relative overflow-hidden rounded-3xl border border-primary/25 bg-[linear-gradient(130deg,#103550_0%,#0d1b2c_48%,#132b34_100%)] p-8 shadow-[0_26px_70px_rgba(0,0,0,.22)] md:p-14">
          <div className="pulse-glow pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-primary/25 blur-[80px]" />

          <p className="section-kicker relative mb-4">Contact</p>

          <h2 className="relative mb-6 max-w-2xl text-3xl font-semibold tracking-[-.04em] text-white md:text-5xl">
            Have a mobile project or opportunity in mind?
          </h2>

          <p className="relative mb-8 max-w-2xl leading-7 text-slate-300">
            I&apos;m interested in opportunities involving Flutter,
            mobile application development and software development.
          </p>


          <div className="relative flex flex-col gap-4 sm:flex-row">

            <a
              href="mailto:loqmanhakeem999@gmail.com"
              className="shine-button rounded-xl bg-primary px-6 py-3.5 text-center font-semibold text-primary-foreground transition hover:-translate-y-0.5"
            >
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/luqman-hakim-51aa68325"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-center font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              LinkedIn
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
