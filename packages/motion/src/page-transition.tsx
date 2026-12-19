import { ViewTransition } from "react"

import type { PageTransitionProps } from "./page-transition.types"

/**
 * Crossfades between routes. Wrap the content of each page.tsx, not a layout:
 * layouts persist across navigations, so enter and exit never fire there.
 * Timing and the reduced-motion fallback are in styles.css.
 */
export function PageTransition({ children }: PageTransitionProps) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  )
}
