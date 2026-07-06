import { experience } from "@/lib/data";
import { Reveal, SectionHeading } from "./primitives";

export function Experience() {
  return (
    <section id="work" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-20 sm:py-28">
      <SectionHeading
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve <span className="text-gradient">shipped.</span>
          </>
        }
        intro="From hospitality IT to founding an AI SaaS — a decade of building brands, systems, and products across Kenya, the US, and beyond."
      />

      <div className="relative mt-14 pl-6 sm:pl-8">
        {/* vertical line */}
        <div className="absolute left-0 top-2 h-full w-px bg-gradient-to-b from-cyan/60 via-border to-transparent" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${job.role}`} delay={Math.min(i * 0.06, 0.3)}>
              <div className="group relative">
                {/* node */}
                <span className="absolute -left-6 top-1.5 grid h-3 w-3 -translate-x-1/2 place-items-center sm:-left-8">
                  <span
                    className={`h-3 w-3 rounded-full border-2 ${
                      job.current
                        ? "border-cyan bg-cyan/30"
                        : "border-border bg-surface"
                    }`}
                  />
                </span>

                <div className="glass-hover rounded-2xl border border-border/70 p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold text-foreground">
                      {job.role}
                      <span className="text-muted"> · {job.company}</span>
                    </h3>
                    <span className="flex items-center gap-2 font-mono text-xs text-muted">
                      {job.current && (
                        <span className="rounded-full bg-emerald/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald">
                          Now
                        </span>
                      )}
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs uppercase tracking-wider text-muted/80">
                    {job.location}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {job.points.map((pt, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan/70" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
