"use client"

import Lenis from "lenis"
import { useRef } from "react"

import { gsap, ScrollTrigger, useGSAP } from "./lib/gsap"
import { isIntroCovering, onIntroClear } from "./lib/intro"
import { FINE_POINTER, MOTION_REDUCED } from "./lib/media.utils"
import type { SmoothScrollProviderProps } from "./smooth-scroll-provider.types"

/** Lenis follows the wheel by this share per frame: higher is a shorter glide. */
const LERP = { full: 0.09, reduced: 0.2 }

/**
 * Mount once near the root. Touch keeps native scrolling. Reduced motion gets a
 * much shorter glide, by the owner's decision (docs/MOTION_SPEC.md).
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ isFine: FINE_POINTER, isReduced: MOTION_REDUCED }, (context) => {
        if (!context.conditions?.isFine) return
        const lerp = context.conditions.isReduced ? LERP.reduced : LERP.full
        const lenis = new Lenis({ lerp, stopInertiaOnNavigate: true })
        const raf = (seconds: number) => lenis.raf(seconds * 1000)

        if (isIntroCovering()) lenis.stop()
        const stopWaiting = onIntroClear(() => lenis.start())

        lenis.on("scroll", ScrollTrigger.update)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        return () => {
          stopWaiting()
          gsap.ticker.remove(raf)
          gsap.ticker.lagSmoothing(500, 33) // GSAP's defaults
          lenis.destroy()
        }
      })
    },
    { scope: rootRef }
  )

  return <div ref={rootRef}>{children}</div>
}
