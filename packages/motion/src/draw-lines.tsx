"use client"

import { DURATION } from "@workspace/design-tokens/motion"
import { createContext, use, useRef } from "react"

import type { DrawGateProps, DrawLinesProps } from "./draw-lines.types"
import { gsap, ScrollTrigger, useGSAP } from "./lib/gsap"
import { MOTION_CONDITIONS } from "./lib/media.utils"
import { revealOnEnter, whenOffScreen } from "./lib/scroll-reveal"

/** Seconds between one step of a diagram and the next. */
const STEP = 0.24

const DrawGateContext = createContext(true)

/** Lets a diagram wait until it is the one on show, as in Selected work. */
export function DrawGate({ open, children }: DrawGateProps) {
  return <DrawGateContext value={open}>{children}</DrawGateContext>
}

/**
 * Draws every `data-draw` SVG line inside, once, in the order of its number.
 * Each line needs `pathLength={1}`. Nothing changes place, so this also runs
 * with reduced motion. Without JavaScript the lines are just there.
 */
export function DrawLines({ children, className }: DrawLinesProps) {
  const isOpen = use(DrawGateContext)
  const rootRef = useRef<HTMLDivElement>(null)
  const isOpenRef = useRef(isOpen)
  const drawRef = useRef<((delay: number) => void) | null>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const mm = gsap.matchMedia()
      // Use this callback's own context below. Adding the outer one here would
      // make each contain the other, and cleanup would never end.
      mm.add(MOTION_CONDITIONS, (context) => {
        // A RevealMask moves this element, so measure its still frame instead.
        const frame = root.closest("[data-reveal-mask]") ?? root

        whenOffScreen(frame, () => {
          const lines = gsap.utils.toArray<SVGLineElement>("[data-draw]", root)
          gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 })

          const draw = (delay: number) => {
            // Covered previews are transparent; stacked mobile ones are not.
            const isVisible = root.checkVisibility({ opacityProperty: true })
            if (!isOpenRef.current && !isVisible) return
            drawRef.current = null
            context.add(() => {
              gsap.to(lines, {
                strokeDashoffset: 0,
                duration: DURATION.mask,
                delay: (index: number) =>
                  delay + Number(lines[index]?.dataset.draw) * STEP,
                clearProps: "strokeDasharray,strokeDashoffset",
              })
            })
          }

          ScrollTrigger.create({
            ...revealOnEnter(frame),
            onEnter: () => {
              drawRef.current = draw
              draw(DURATION.mask)
            },
          })
        })

        return () => {
          drawRef.current = null
        }
      })
    },
    { scope: rootRef }
  )

  useGSAP(
    () => {
      isOpenRef.current = isOpen
      if (isOpen) drawRef.current?.(DURATION.state)
    },
    { dependencies: [isOpen] }
  )

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  )
}
