"use client"

import { createContext, use, useEffect } from "react"

/** SmoothScrollProvider fills this in. Without it, there is nothing to lock. */
export const ScrollLockContext = createContext<(isLocked: boolean) => void>(
  () => {}
)

/**
 * Holds Lenis still, for example while a dialog is open. Lenis scrolls with
 * `window.scrollTo`, which `overflow: hidden` on the page does not stop.
 */
export function useScrollLock(isLocked: boolean) {
  const setLocked = use(ScrollLockContext)

  useEffect(() => {
    if (!isLocked) return
    setLocked(true)
    return () => setLocked(false)
  }, [isLocked, setLocked])
}
