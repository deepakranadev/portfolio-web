/**
 * - `load`: plays at once, for the landing h1
 * - `page-enter`: waits for the old page to fade out, for a case study h1
 * - `scroll`: plays when the heading scrolls into view
 */
export type SplitHeadlineTrigger = "load" | "page-enter" | "scroll"

export interface SplitHeadlineProps {
  as: "h1" | "h2"
  trigger: SplitHeadlineTrigger
  /** Plain text only: SplitText rewrites the markup, which would break React nodes. */
  children: string
  id?: string
  className?: string
}
