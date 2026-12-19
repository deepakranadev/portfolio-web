import type { ReactNode } from "react"

export interface WorkListContextValue {
  activeSlug: string
  activate: (slug: string) => void
}

export interface WorkListProps {
  initialSlug: string
  children: ReactNode
}

export interface WorkListItemProps {
  slug: string
  children: ReactNode
}
