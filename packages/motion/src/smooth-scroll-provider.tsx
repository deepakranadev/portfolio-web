"use client"

import Lenis from "lenis"
import { useCallback, useRef } from "react"

import { gsap, ScrollTrigger, useGSAP } from "./lib/gsap"
import { isIntroCovering, onIntroClear } from "./lib/intro"
import { FINE_POINTER } from "./lib/media.utils"
import { ScrollLockContext } from "./lib/scroll-lock"
import type { SmoothScrollProviderProps } from "./smooth-scroll-provider.types"

/** Lenis follows the wheel by this share per frame: higher is a shorter glide. */
const LERP = 0.09

/**
 * Mount once near the root. Touch keeps native scrolling. With reduced motion
 * Lenis itself drops the glide, so scrolling is instant.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const isLockedRef = useRef(false)

  // The intro and an open dialog can overlap: scroll only when both are gone.
  const syncLenis = useCallback(() => {
    if (isLockedRef.current || isIntroCovering()) lenisRef.current?.stop()
    else lenisRef.current?.start()
  }, [])

  const setLocked = useCallback(
    (isLocked: boolean) => {
      isLockedRef.current = isLocked
      syncLenis()
    },
    [syncLenis]
  )

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(FINE_POINTER, () => {
        const lenis = new Lenis({ lerp: LERP, stopInertiaOnNavigate: true })
        const raf = (seconds: number) => lenis.raf(seconds * 1000)

        lenisRef.current = lenis
        syncLenis()
        const stopWaiting = onIntroClear(syncLenis)

        lenis.on("scroll", ScrollTrigger.update)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        return () => {
          stopWaiting()
          gsap.ticker.remove(raf)
          gsap.ticker.lagSmoothing(500, 33) // GSAP's defaults
          lenis.destroy()
          lenisRef.current = null
        }
      })
    },
    { scope: rootRef }
  )

  return (
    <ScrollLockContext value={setLocked}>
      <div ref={rootRef}>{children}</div>
    </ScrollLockContext>
  )
}
