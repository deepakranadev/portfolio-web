const SESSION_KEY = "intro-played"

/**
 * Runs while the HTML is parsed, before first paint. The landing page gets the
 * intro once per session, unless the link points at a section. Blocked storage
 * throws and counts as already played, so it can never repeat forever.
 */
export function getIntroScript(everyLoad: boolean) {
  return `try{if(location.pathname==="/"&&!location.hash&&(${everyLoad}||!sessionStorage.getItem("${SESSION_KEY}"))){sessionStorage.setItem("${SESSION_KEY}","1");document.documentElement.dataset.intro="play"}}catch{}`
}

/** Start of each beat, in seconds. The whole intro takes about 1.85s. */
export const BEAT = {
  name: 0.1,
  nameOut: 0.7,
  open: 0.95,
  /**
   * The halves are far enough apart for the hero to start arriving. Every
   * delay here is added to the landing page's LCP.
   */
  clear: 1.3,
} as const
