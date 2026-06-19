"use client";

import { useSyncExternalStore } from "react";

export type ViewMode = "human" | "agent";
const STORAGE_KEY = "featurely-view-mode";

const listeners = new Set<() => void>();

function getSnapshot(): ViewMode {
  if (typeof window === "undefined") return "human";
  return localStorage.getItem(STORAGE_KEY) === "agent" ? "agent" : "human";
}

// SSR / first paint always renders the human marketing page.
function getServerSnapshot(): ViewMode {
  return "human";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function setMode(mode: ViewMode) {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function useViewMode() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { mode, setMode };
}
