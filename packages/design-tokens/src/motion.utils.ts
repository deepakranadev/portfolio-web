// GSAP needs numbers, so these repeat the motion values in theme.css.
// Change both together.

/** Control points of `--ease-kestrel`, in the form CustomEase expects. */
export const KESTREL_CURVE = "0.2,0,0,1"

/** Entrances only. Everything else uses kestrel, the GSAP default. */
export const EASE = {
  /** The intro's vermilion line, which has to be seen crossing. */
  sweep: "power2.inOut",
  /** Large masked moves: the curtain, headline lines and the role roll. */
  lift: "power4.out",
  /** Small rises: hero copy and scroll reveals. */
  rise: "power3.out",
} as const

/** The duration tiers from docs/MOTION_SPEC.md, in seconds. */
export const DURATION = {
  state: 0.12,
  enter: 0.2,
  rise: 0.45,
  mask: 0.48,
  reveal: 0.55,
  page: 0.6,
} as const

/** Gap between headline lines, hero items and revealed rows, in seconds. */
export const STAGGER = 0.08
