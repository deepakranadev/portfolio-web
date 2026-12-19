import { gsap, ScrollTrigger } from "./gsap"

/** True when the reader can already see the element or has scrolled past it. */
export function hasReachedViewport(element: Element) {
  return element.getBoundingClientRect().top < window.innerHeight
}

/**
 * Runs `create` unless the element is already on screen. Waits one tick so a
 * restored scroll position is in place; the element is off screen if it runs,
 * so nothing visible flashes. Call inside a GSAP context, which cleans it up.
 */
export function whenOffScreen(element: Element, create: () => void) {
  gsap.delayedCall(0, () => {
    if (!hasReachedViewport(element)) create()
  })
}

/**
 * "top 80%", or the end of the page for elements too low to reach it, which
 * would otherwise stay hidden. GSAP's own `clamp()` is not enough: it only
 * corrects `start` in a global refresh, not when a trigger is created.
 */
export function getRevealStart(element: Element) {
  const top = element.getBoundingClientRect().top + window.scrollY
  const lastReachable = ScrollTrigger.maxScroll(window) - 1
  return Math.min(top - window.innerHeight * 0.8, lastReachable)
}

export function revealOnEnter(element: Element): ScrollTrigger.Vars {
  return {
    trigger: element,
    start: () => getRevealStart(element),
    once: true,
  }
}
