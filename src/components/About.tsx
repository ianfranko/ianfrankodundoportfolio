import { pillars, profile } from "@/lib/data";
import { Reveal, SectionHeading } from "./primitives";
import { iconMap } from "./icons";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-20 sm:py-28">
      <SectionHeading
        eyebrow="About"
        title={
          <>
            Marketing brain, engineer&apos;s hands,{" "}
            <span className="text-gradient">designer&apos;s eye.</span>
          </>
        }
        intro={profile.summary}
      />

      {/* Builder / Grind / Explorer */}
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {pillars.map((p, i) => {
          const Icon = iconMap[p.icon as keyof typeof iconMap];
          return (
            <Reveal key={p.key} delay={i * 0.1}>
              <div className="border-gradient glass-hover h-full rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-cyan">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-mono text-sm uppercase tracking-widest text-foreground">
                    {p.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
