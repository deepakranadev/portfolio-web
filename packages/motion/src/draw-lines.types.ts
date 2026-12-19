import type { ReactNode } from "react"

export interface DrawLinesProps {
  children: ReactNode
  className?: string
}

export interface DrawGateProps {
  /** False while something else covers the diagram. */
  open: boolean
  children: ReactNode
}
