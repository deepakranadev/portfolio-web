"use client"

import Lenis from "lenis"
import { useRef } from "react"

import { gsap, ScrollTrigger, useGSAP } from "./lib/gsap"
import { FINE_POINTER_MOTION } from "./lib/media.utils"
import type { SmoothScrollProviderProps } from "./smooth-scroll-provider.types"

/** Mount once near the root. Touch and reduced motion keep native scrolling. */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(FINE_POINTER_MOTION, () => {
        const lenis = new Lenis({ lerp: 0.1, stopInertiaOnNavigate: true })
        const raf = (seconds: number) => lenis.raf(seconds * 1000)

        lenis.on("scroll", ScrollTrigger.update)
        gsap.ticker.add(raf)
        gsap.ticker.lagSmoothing(0)

        return () => {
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
