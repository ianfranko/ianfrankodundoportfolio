import { profile } from "@/lib/data";
import { Reveal } from "./primitives";
import {
  IconArrowUpRight,
  IconGitHub,
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconPhone,
  IconTikTok,
} from "./icons";

const socials = [
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: IconLinkedIn },
  { label: "GitHub", href: profile.socials.github, Icon: IconGitHub },
  { label: "TikTok", href: profile.socials.tiktok, Icon: IconTikTok },
  { label: "Instagram", href: profile.socials.instagram, Icon: IconInstagram },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:py-28">
      <Reveal>
        <div className="border-gradient relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-border p-8 sm:p-14">
          <div className="glow absolute -left-20 -top-20 h-60 w-60 rounded-full bg-violet/20" />
          <div className="glow absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-cyan/20" />

          <div className="relative">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
              Let&apos;s build
            </span>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Have a product, campaign, or idea{" "}
              <span className="text-gradient">worth shipping?</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              Whether it&apos;s a growth engine, an AI tool, or a full product
              build — I&apos;d love to hear about it. Reach out and let&apos;s make
              it real.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
              >
                <IconMail className="h-4 w-4" />
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full glass glass-hover px-6 py-3.5 text-sm font-medium"
              >
                <IconPhone className="h-4 w-4 text-cyan" />
                {profile.phone}
              </a>
            </div>

            {/* socials */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass glass-hover group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted"
                >
                  <Icon className="h-4 w-4 text-foreground" />
                  {label}
                  <IconArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 px-5 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-cyan to-violet font-mono text-xs font-bold text-black">
            IO
          </span>
          <span className="text-sm text-muted">
            © {new Date().getFullYear()} Ian Frank Odundo
          </span>
        </div>
        <p className="font-mono text-xs text-muted/70">
          {profile.handle} · Builder · Grind · Explorer
        </p>
        <p className="text-xs text-muted/70">
          Built with Next.js, Tailwind &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}
