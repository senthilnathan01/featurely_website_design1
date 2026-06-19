import type Lenis from "lenis";

/** Shared handle to the active Lenis instance so non-scroll components
 * (e.g. the view-mode toggle) can drive programmatic scrolling. */
export const lenisRef: { current: Lenis | null } = { current: null };
