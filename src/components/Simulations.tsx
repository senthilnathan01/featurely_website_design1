"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { SIMULATIONS } from "@/lib/content";

export default function Simulations() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const sim = SIMULATIONS[active];

  return (
    <section id="simulations" className="py-24 sm:py-32" aria-label="Simulations you can run">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.18em] text-violet-bright uppercase">
            Run a simulation
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-5xl">
            Test the decision before you make it.
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Pick what you&apos;re deciding. Featurely runs it against a synthetic population and
            shows you the behavioral drivers behind the result.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            {/* Tabs */}
            <div
              role="tablist"
              aria-label="Simulation types"
              className="flex gap-3 lg:flex-col lg:gap-3"
            >
              {SIMULATIONS.map((s, i) => {
                const selected = i === active;
                return (
                  <button
                    key={s.id}
                    role="tab"
                    aria-selected={selected}
                    aria-label={s.name}
                    onClick={() => setActive(i)}
                    className={`flex flex-1 items-center gap-3 rounded-xl border p-4 text-left transition-colors lg:flex-none ${
                      selected
                        ? "border-violet/60 bg-ink-2"
                        : "border-line bg-ink-2/40 hover:border-line hover:bg-ink-2"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-base ${
                        selected ? "bg-violet text-ink" : "bg-ink-3 text-muted"
                      }`}
                      aria-hidden="true"
                    >
                      {s.symbol}
                    </span>
                    <span
                      className={`hidden font-display text-sm font-semibold sm:block ${
                        selected ? "text-paper" : "text-muted"
                      }`}
                    >
                      {s.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active panel */}
            <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-line bg-ink-2 p-6 sm:p-8">
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-50 blur-3xl"
                style={{ background: "radial-gradient(circle, rgba(124,107,255,0.25), transparent 70%)" }}
                aria-hidden="true"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={sim.id}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  role="tabpanel"
                >
                  <p className="font-mono text-xs tracking-[0.18em] text-violet-bright uppercase">
                    {sim.name}
                  </p>
                  <p className="mt-3 max-w-md font-display text-xl font-semibold leading-snug text-paper sm:text-2xl">
                    {sim.desc}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {sim.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line bg-ink px-3 py-1 font-mono text-xs text-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={sim.url}
                    className="mt-7 inline-flex items-center gap-1.5 rounded-md bg-violet px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-violet-bright"
                  >
                    {sim.cta} <span aria-hidden="true">→</span>
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
