"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import AssemblyCanvas from "./AssemblyCanvas";
import { ASSEMBLY_STAGES } from "@/lib/content";

// Canvas progress at which stage i reads as "complete".
const MILESTONES = [0.16, 0.38, 0.58, 0.76, 0.95];

function StageCopy({ index, active }: { index: number; active: boolean }) {
  const stage = ASSEMBLY_STAGES[index];
  return (
    <div className={`transition-opacity duration-300 ${active ? "opacity-100" : "opacity-35"}`}>
      <p className="font-mono text-xs tracking-[0.18em] text-violet-bright uppercase">
        {stage.kicker}
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold sm:text-2xl">{stage.title}</h3>
      <p className={`mt-2 max-w-sm text-sm leading-relaxed text-muted ${active ? "" : "hidden lg:block"}`}>
        {stage.body}
      </p>
    </div>
  );
}

/** Vertical rail (desktop) tracking progress through the five stages. */
function StageRail({ progress, stage }: { progress: ReturnType<typeof useSpring>; stage: number }) {
  return (
    <div className="relative flex w-6 flex-col items-center" aria-hidden="true">
      <div className="absolute top-1 bottom-1 w-px bg-line" />
      <motion.div
        className="absolute top-1 w-px origin-top bg-gradient-to-b from-violet to-violet-bright"
        style={{ bottom: 4, scaleY: progress }}
      />
      <div className="relative flex h-full flex-col justify-between py-1">
        {ASSEMBLY_STAGES.map((s, i) => (
          <div
            key={s.id}
            className={`h-2.5 w-2.5 rounded-full border transition-colors duration-300 ${
              i <= stage ? "border-violet-bright bg-violet-bright" : "border-line bg-ink"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/** Horizontal dots (mobile) tracking progress through the five stages. */
function StageDots({ stage }: { stage: number }) {
  return (
    <div className="flex justify-center gap-2" aria-hidden="true">
      {ASSEMBLY_STAGES.map((s, i) => (
        <span
          key={s.id}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            i === stage
              ? "w-6 bg-violet-bright"
              : i < stage
                ? "w-1.5 bg-violet"
                : "w-1.5 bg-line"
          }`}
        />
      ))}
    </div>
  );
}

/**
 * One pinned section drives the assembly for every screen size.
 * Desktop: rail + five-stage copy column + large canvas, side by side.
 * Mobile: one small canvas fixed at the top while only the active stage text
 * changes underneath it — same scroll position, same progress value.
 */
function PinnedAssembly() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  // Light spring only — Lenis already smooths the scroll, so we keep this snappy
  // to avoid a laggy, double-smoothed feel.
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.25 });
  const [stage, setStage] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setStage(Math.min(4, Math.max(0, Math.floor(v * 5))));
  });
  const activeStage = ASSEMBLY_STAGES[stage];

  return (
    <div ref={containerRef} className="relative h-[520vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Desktop */}
        <div className="hidden h-full items-center lg:flex">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-[auto_minmax(0,5fr)_minmax(0,7fr)] items-center gap-8 px-6 xl:gap-12">
            <StageRail progress={progress} stage={stage} />
            <div className="space-y-8" aria-live="polite">
              {ASSEMBLY_STAGES.map((s, i) => (
                <StageCopy key={s.id} index={i} active={i === stage} />
              ))}
            </div>
            <AssemblyCanvas progress={progress} className="max-h-[82vh]" />
          </div>
        </div>

        {/* Mobile: fixed compact figure on top, changing text below */}
        <div className="flex h-full flex-col px-6 pt-[max(5rem,12vh)] pb-10 lg:hidden">
          <div className="flex justify-center">
            <AssemblyCanvas progress={progress} className="w-[62%] max-w-[240px]" showCard={false} />
          </div>
          <div className="mt-5">
            <StageDots stage={stage} />
          </div>
          <div className="mt-6 flex-1" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <p className="font-mono text-xs tracking-[0.18em] text-violet-bright uppercase">
                  {activeStage.kicker}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{activeStage.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted">{activeStage.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Reduced-motion fallback: five static stacked steps, no pinning. */
function SteppedStage({ index }: { index: number }) {
  const target = MILESTONES[index];
  const progress = useMotionValue(target);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  useEffect(() => {
    progress.set(target);
  }, [inView, progress, target]);

  return (
    <div ref={ref} className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
      <StageCopy index={index} active />
      <AssemblyCanvas progress={progress} />
    </div>
  );
}

function SteppedAssembly() {
  return (
    <div className="mx-auto max-w-5xl space-y-20 px-6">
      {ASSEMBLY_STAGES.map((s, i) => (
        <SteppedStage key={s.id} index={i} />
      ))}
    </div>
  );
}

export default function AssemblyScroll() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="how-it-works" aria-label="How Featurely works" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-violet-bright uppercase">
          How it works
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">
          Watch a synthetic human assemble.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          From raw signals to one explainable decision. You can see and audit every layer of the
          model.
        </p>
      </div>

      <div className="mt-8">
        {reducedMotion ? (
          <div className="pt-8">
            <SteppedAssembly />
          </div>
        ) : (
          <PinnedAssembly />
        )}
      </div>
    </section>
  );
}
