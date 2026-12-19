"use client"

import { Search } from "lucide-react"
import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

import { isQuickNavShortcut } from "./quick-nav-shortcut.utils"
import type { QuickNavProps } from "./quick-nav.types"

const QuickNavDialog = dynamic(
  () => import("./quick-nav-dialog").then((module) => module.QuickNavDialog),
  { ssr: false }
)

export function QuickNav({ groups }: QuickNavProps) {
  const [open, setOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  // Once loaded it stays mounted, so closing can fade out and return focus.
  if (open && !isLoaded) setIsLoaded(true)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!isQuickNavShortcut(event)) return
      event.preventDefault()
      setOpen((isOpen) => !isOpen)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Quick navigation"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="Control+K Meta+K"
        className="-mr-3 grid size-11 cursor-pointer place-items-center rounded-sm text-on-surface-muted outline-ring transition-[color] hover:text-on-surface focus-visible:outline-2 md:mr-0 md:ml-auto"
      >
        <Search aria-hidden className="size-4" />
      </button>
      {isLoaded ? (
        <QuickNavDialog groups={groups} open={open} onOpenChange={setOpen} />
      ) : null}
    </>
  )
}
