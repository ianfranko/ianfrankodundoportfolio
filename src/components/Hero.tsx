"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { IconArrow, IconDownload, IconPin } from "./icons";

const ease = [0.22, 1, 0.36, 1] as const;

function useRotating(items: readonly string[], interval = 2600) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % items.length), interval);
    return () => clearInterval(t);
  }, [items.length, interval]);
  return items[i];
}

export function Hero() {
  const role = useRotating(profile.roles);

  return (
    <section id="top" className="relative flex min-h-svh items-center pt-28 pb-16">
      <div className="mx-auto w-full max-w-5xl px-5">
        {/* status pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-sm text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
          </span>
          Founder @ WinWil · Building{" "}
          <span className="font-medium text-foreground">Sauti</span>
        </motion.div>

        {/* headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease }}
          className="mt-7 text-[clamp(2.6rem,8vw,5.5rem)] font-semibold leading-[0.98] tracking-tight"
        >
          Ian Frank
          <br />
          <span className="text-gradient">Odundo</span>
        </motion.h1>

        {/* rotating role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease }}
          className="mt-6 flex items-center gap-3 font-mono text-lg text-foreground sm:text-xl"
        >
          <span className="text-cyan">&gt;</span>
          <span className="relative inline-block h-7 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={role}
                initial={{ y: 26, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -26, opacity: 0 }}
                transition={{ duration: 0.4, ease }}
                className="block whitespace-nowrap"
              >
                {role}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="animate-blink text-cyan">_</span>
        </motion.div>

        {/* tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
        >
          {profile.tagline}
        </motion.p>

        {/* meta + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
          >
            View my work
            <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="/Ian-Frank-Odundo-CV.pdf"
            className="inline-flex items-center gap-2 rounded-full glass glass-hover px-6 py-3 text-sm font-medium text-foreground"
          >
            <IconDownload className="h-4 w-4" />
            Download CV
          </a>
          <span className="inline-flex items-center gap-1.5 pl-1 text-sm text-muted">
            <IconPin className="h-4 w-4 text-cyan" />
            {profile.location}
          </span>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/15 p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-cyan"
          />
        </div>
      </motion.div>
    </section>
  );
}
