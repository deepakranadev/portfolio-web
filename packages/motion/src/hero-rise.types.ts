import type { ReactNode } from "react"

export interface HeroRiseProps {
  /** Each direct child rises in turn. */
  children: ReactNode
  /** Place in the hero's queue, one stagger apart. The headline is at 1. */
  order: number
  className?: string
}
