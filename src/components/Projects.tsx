import { projects, type Project } from "@/lib/data";
import { Reveal, SectionHeading } from "./primitives";
import { IconArrowUpRight, IconSpark } from "./icons";

function StackChips({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((s) => (
        <span
          key={s}
          className="rounded-md border border-border bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-muted"
        >
          {s}
        </span>
      ))}
    </div>
  );
}

function LinkRow({ p }: { p: Project }) {
  if (!p.link) return null;
  return (
    <a
      href={p.link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan transition-colors hover:text-foreground"
    >
      {p.linkLabel ?? "Visit"}
      <IconArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}

function FeaturedCard({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <article className="border-gradient glass-hover group relative h-full overflow-hidden rounded-3xl border border-border p-6 sm:p-8">
        {/* glow accent */}
        <div className="glow absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative flex h-full flex-col">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                  {p.name}
                </h3>
                {p.status && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                    {p.status}
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-cyan">
                {p.tag}
              </p>
            </div>
            <IconSpark className="h-5 w-5 shrink-0 text-violet/70" />
          </div>

          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{p.blurb}</p>

          <div className="mt-6 space-y-4">
            <StackChips stack={p.stack} />
            <LinkRow p={p} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function SmallCard({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal delay={index * 0.05}>
      <article className="glass-hover group h-full rounded-2xl border border-border/70 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-foreground">{p.name}</h3>
          {p.link && (
            <IconArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-cyan" />
          )}
        </div>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-cyan/80">
          {p.tag}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{p.blurb}</p>
        <div className="mt-4 space-y-3">
          <StackChips stack={p.stack} />
          <LinkRow p={p} />
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              Products that move{" "}
              <span className="text-gradient">real numbers.</span>
            </>
          }
          intro="AI tools, client platforms, and community products — from a live-pilot SaaS to booking systems and dashboards."
        />

        {/* featured */}
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {featured.map((p, i) => (
            <FeaturedCard key={p.name} p={p} index={i} />
          ))}
        </div>

        {/* grid */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <SmallCard key={p.name} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
