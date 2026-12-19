/**
 * The intro's state lives on <html data-intro>, so CSS and every component can
 * read it without sharing React state:
 * - absent: no intro on this page load
 * - `play`: set before first paint by the inline script
 * - `running`: GSAP has taken over
 * - `clear`: the hero is uncovered and may start
 * - `done`: the curtain is gone
 */
export type IntroState = "play" | "running" | "clear" | "done"

const CLEAR_EVENT = "intro:clear"

export function getIntroState() {
  return document.documentElement.dataset.intro as IntroState | undefined
}

export function setIntroState(state: IntroState) {
  document.documentElement.dataset.intro = state
}

export function isIntroCovering() {
  const state = getIntroState()
  return state === "play" || state === "running"
}

export function clearIntro() {
  setIntroState("clear")
  // Next microtask: outside the intro's GSAP context, which would otherwise
  // take ownership of every animation the listeners create.
  queueMicrotask(() => window.dispatchEvent(new Event(CLEAR_EVENT)))
}

/** Runs now if nothing covers the page, otherwise once the curtain has lifted. */
export function onIntroClear(callback: () => void) {
  if (!isIntroCovering()) {
    callback()
    return () => {}
  }
  window.addEventListener(CLEAR_EVENT, callback, { once: true })
  return () => window.removeEventListener(CLEAR_EVENT, callback)
}
