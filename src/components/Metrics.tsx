import { metrics } from "@/lib/data";
import { CountUp, Reveal } from "./primitives";

const accentClass: Record<string, string> = {
  cyan: "text-cyan",
  violet: "text-violet",
  emerald: "text-emerald",
  blue: "text-blue",
};

export function Metrics() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-4">
        {metrics.map((m, i) => (
          <Reveal
            key={m.label}
            delay={i * 0.08}
            className="bg-surface/80 p-6 sm:p-8"
          >
            <div
              className={`text-4xl font-semibold tracking-tight sm:text-5xl ${accentClass[m.accent]}`}
            >
              <CountUp
                value={m.value}
                prefix={"prefix" in m ? m.prefix : ""}
                suffix={"suffix" in m ? m.suffix : ""}
              />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{m.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
