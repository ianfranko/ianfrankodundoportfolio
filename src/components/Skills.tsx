import { certifications, education, skills } from "@/lib/data";
import { Reveal, SectionHeading } from "./primitives";
import { IconCheck } from "./icons";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-20 sm:py-28">
      <SectionHeading
        eyebrow="Toolkit"
        title={
          <>
            The stack behind the <span className="text-gradient">work.</span>
          </>
        }
        intro="Full-stack engineering, AI integration, performance marketing, and product design — one person, one continuous pipeline from idea to launch."
      />

      {/* skill groups */}
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.06}>
            <div className="glass-hover h-full rounded-2xl border border-border/70 p-5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-cyan">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-border bg-white/[0.03] px-2.5 py-1.5 text-sm text-foreground/90"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* education + certs */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Reveal>
          <div className="glass h-full rounded-2xl border border-border/70 p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-violet">
              Education
            </h3>
            <ul className="mt-4 space-y-3">
              {education.map((e) => (
                <li key={e.title} className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">{e.title}</p>
                    <p className="text-xs text-muted">{e.org}</p>
                  </div>
                  <span className="font-mono text-xs text-muted">{e.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass h-full rounded-2xl border border-border/70 p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-violet">
              Certifications
            </h3>
            <ul className="mt-4 space-y-2.5">
              {certifications.map((c) => (
                <li key={c} className="flex gap-2.5 text-sm text-muted">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
