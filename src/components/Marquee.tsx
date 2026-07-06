import { techStack } from "@/lib/data";

export function Marquee() {
  const items = [...techStack, ...techStack];
  return (
    <section aria-label="Tech stack" className="border-y border-border/60 py-6">
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {items.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="font-mono text-sm uppercase tracking-widest text-muted/70"
            >
              {t}
              <span className="ml-10 text-cyan/40">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
