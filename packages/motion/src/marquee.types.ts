import type { ReactNode } from "react"

export interface MarqueeProps {
  /** Accessible name for the strip, which can be focused to pause it. */
  label: string
  /** `li` elements. They are rendered twice to close the loop. */
  children: ReactNode
  className?: string
}
