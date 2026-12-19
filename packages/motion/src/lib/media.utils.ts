export const MOTION_ALLOWED = "(prefers-reduced-motion: no-preference)"
export const MOTION_REDUCED = "(prefers-reduced-motion: reduce)"
export const FINE_POINTER = "(hover: hover) and (pointer: fine)"

/** For effects that keep a calmer version instead of switching off. */
export const MOTION_CONDITIONS = {
  isFull: MOTION_ALLOWED,
  isReduced: MOTION_REDUCED,
}
