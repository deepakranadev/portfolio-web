import type { ReactNode } from "react"

export interface HeroRiseProps {
  /** Each direct child rises in turn. */
  children: ReactNode
  className?: string
}
