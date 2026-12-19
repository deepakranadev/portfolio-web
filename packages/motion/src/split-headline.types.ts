/**
 * - `load`: plays at once, or after the intro, for the landing h1
 * - `page-enter`: waits for the old page to fade out, for a case study h1
 */
export type SplitHeadlineTrigger = "load" | "page-enter"

export interface SplitHeadlineProps {
  trigger: SplitHeadlineTrigger
  /** Plain text only: SplitText rewrites the markup, which would break React nodes. */
  children: string
  id?: string
  className?: string
}
