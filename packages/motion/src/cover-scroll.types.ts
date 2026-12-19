import type { ReactNode } from "react"

export interface CoverScrollProps {
  /** The anchor for `behind`. A pinned element cannot be scrolled to itself. */
  id: string
  /** Holds still once its end is on screen. */
  behind: ReactNode
  /** Slides up over it. Needs an opaque background and at least a full screen. */
  children: ReactNode
}
