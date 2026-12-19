const SESSION_KEY = "intro-played"

/**
 * Runs while the HTML is parsed, before first paint. The landing page gets the
 * intro once per session, unless the link points at a section. Blocked storage
 * throws and counts as already played, so it can never repeat forever.
 */
export function getIntroScript(everyLoad: boolean) {
  return `try{if(location.pathname==="/"&&!location.hash&&(${everyLoad}||!sessionStorage.getItem("${SESSION_KEY}"))){sessionStorage.setItem("${SESSION_KEY}","1");document.documentElement.dataset.intro="play"}}catch{}`
}

/** Start of each beat, in seconds. The whole intro takes about 2.1s. */
export const BEAT = {
  name: 0.15,
  nameOut: 0.95,
  open: 1.25,
  /** The halves are far enough apart for the hero to start arriving. */
  clear: 1.65,
} as const
