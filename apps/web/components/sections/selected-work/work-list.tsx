"use client"

import { DrawGate } from "@workspace/motion/draw-lines"
import { createContext, use, useMemo, useState } from "react"

import type {
  WorkListContextValue,
  WorkListItemProps,
  WorkListProps,
} from "./work-list.types"

const WorkListContext = createContext<WorkListContextValue | null>(null)

/**
 * Owns which project is previewed. Rows and previews stay server-rendered and
 * read the state through `group-data-active/work`.
 */
export function WorkList({ initialSlug, children }: WorkListProps) {
  const [activeSlug, setActiveSlug] = useState(initialSlug)
  const value = useMemo(
    () => ({ activeSlug, activate: setActiveSlug }),
    [activeSlug]
  )

  return (
    <WorkListContext value={value}>
      <ol className="border-b lg:relative lg:flex lg:min-h-120 lg:flex-col">
        {children}
      </ol>
    </WorkListContext>
  )
}

export function WorkListItem({ slug, children }: WorkListItemProps) {
  const context = use(WorkListContext)
  if (!context) throw new Error("WorkListItem must be used inside WorkList")

  const { activeSlug, activate } = context
  const isActive = slug === activeSlug

  return (
    <li
      data-active={isActive ? "" : undefined}
      onPointerEnter={() => activate(slug)}
      onFocus={() => activate(slug)}
      className="group/work border-t lg:w-5/12 lg:flex-1"
    >
      <DrawGate open={isActive}>{children}</DrawGate>
    </li>
  )
}
