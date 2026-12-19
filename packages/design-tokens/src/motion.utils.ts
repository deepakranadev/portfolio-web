// GSAP needs numbers, so these repeat the motion values in theme.css.
// Change both together.

/** Control points of `--ease-kestrel`, in the form CustomEase expects. */
export const KESTREL_CURVE = "0.2,0,0,1"

/** The duration tiers from docs/MOTION_SPEC.md, in seconds. */
export const DURATION = {
  state: 0.12,
  enter: 0.2,
  mask: 0.48,
  page: 0.6,
  reveal: 0.7,
} as const
