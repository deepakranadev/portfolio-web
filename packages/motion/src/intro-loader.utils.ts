const SESSION_KEY = "intro-played"

/**
 * Runs while the HTML is parsed, before first paint. Only a first visit to the
 * landing page, without an anchor and with motion allowed, gets the intro.
 * Blocked storage counts as already played, so it can never repeat forever.
 */
export const INTRO_SCRIPT = `try{if(location.pathname==="/"&&!location.hash&&!sessionStorage.getItem("${SESSION_KEY}")&&matchMedia("(prefers-reduced-motion: no-preference)").matches){sessionStorage.setItem("${SESSION_KEY}","1");document.documentElement.dataset.intro="play"}}catch{}`

/** Seconds. The sweep, then the lift: about 1.1s in total. */
export const SWEEP_DURATION = 0.6
/** How far into the lift the hero counts as uncovered: 99% at power4.out. */
export const CLEAR_OFFSET = 0.28
