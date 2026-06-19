"use client";

import { useViewMode } from "./ViewMode";

/**
 * Renders the human marketing page or the agent-readable document depending on
 * the current view mode. Both are passed as props (server components are fine)
 * so only the active branch is mounted.
 */
export default function ModeSwitch({
  human,
  agent,
}: {
  human: React.ReactNode;
  agent: React.ReactNode;
}) {
  const { mode } = useViewMode();
  return <>{mode === "agent" ? agent : human}</>;
}
