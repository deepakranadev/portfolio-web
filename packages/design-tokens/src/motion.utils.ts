// GSAP needs numbers, so these repeat the motion values in theme.css.
// Change both together.

/** Control points of `--ease-kestrel`, in the form CustomEase expects. */
export const KESTREL_CURVE = "0.2,0,0,1"

/** Entrances only. Everything else uses kestrel, the GSAP default. */
export const EASE = {
  /** Turns that start and stop softly: the role wheel, the intro's name. */
  sweep: "power2.inOut",
  /** The intro's line growing and its halves parting. */
  open: "power4.inOut",
  /** Large masked moves: the curtain, headline lines and the role roll. */
  lift: "power4.out",
  /** Small rises: hero copy and scroll reveals. */
  rise: "power3.out",
} as const

/** The duration tiers from docs/MOTION_SPEC.md, in seconds. */
export const DURATION = {
  state: 0.12,
  enter: 0.2,
  mask: 0.48,
  reveal: 0.55,
  rise: 0.6,
  page: 0.6,
  wheel: 0.9,
  open: 0.9,
  /** The marquee gliding to a stop under the pointer, and back up to speed. */
  coast: 0.8,
} as const

/** Seconds between items, long enough to read as one by one. */
export const STAGGER = 0.12
