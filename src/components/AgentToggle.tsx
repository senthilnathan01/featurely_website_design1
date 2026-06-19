"use client";

import { useEffect, useRef } from "react";
import { useViewMode, type ViewMode } from "./ViewMode";

const MODES: ViewMode[] = ["human", "agent"];

export default function AgentToggle() {
  const { mode, setMode } = useViewMode();
  const firstRun = useRef(true);

  // The toggle lives in the footer. Switching modes changes the page height a
  // lot (the human page is far taller), so a stale pixel offset would dump the
  // user mid-page. After the new view commits, snap them back to the end — to
  // the toggle — where they left off. Skip the initial mount. (scrollIntoView
  // works with Lenis, which syncs to the resulting position.)
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const snapToFooter = () => document.querySelector("footer")?.scrollIntoView({ block: "end" });
    const raf = requestAnimationFrame(snapToFooter);
    const timer = setTimeout(snapToFooter, 150); // fallback for heavier mounts
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [mode]);

  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-xs tracking-[0.18em] text-muted uppercase">View</span>
      <div
        role="group"
        aria-label="Choose how to read this site"
        className="inline-flex w-fit rounded-full border border-line bg-ink p-0.5"
      >
        {MODES.map((m) => {
          const selected = mode === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={selected}
              className={`rounded-full px-4 py-1.5 font-mono text-xs tracking-wider transition-colors ${
                selected ? "bg-violet text-ink" : "text-muted hover:text-paper"
              }`}
            >
              {m.toUpperCase()}
            </button>
          );
        })}
      </div>
      <p className="max-w-[15rem] text-xs leading-relaxed text-muted">
        {mode === "agent"
          ? "Agent-readable view. Switch to HUMAN for the full site."
          : "Reading as an agent? Switch to AGENT for structured content."}
      </p>
    </div>
  );
}
