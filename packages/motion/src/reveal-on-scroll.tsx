"use client"

import { DURATION, EASE, STAGGER } from "@workspace/design-tokens/motion"
import { useRef } from "react"

import { gsap, ScrollTrigger, useGSAP } from "./lib/gsap"
import { MOTION_CONDITIONS } from "./lib/media.utils"
import { getRevealStart, hasReachedViewport } from "./lib/scroll-reveal"
import type { RevealOnScrollProps } from "./reveal-on-scroll.types"

const ITEM = "[data-reveal]"
const RISE = 40

/**
 * Mount once per page. Every `data-reveal` element inside rises into place the
 * first time it is scrolled to; ones that arrive together come one by one.
 * With reduced motion they fade in without moving.
 * Opacity, not visibility, so links stay focusable and findable while hidden.
 */
export function RevealOnScroll({ children }: RevealOnScrollProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const mm = gsap.matchMedia()
      mm.add(MOTION_CONDITIONS, (context) => {
        const y = context.conditions?.isReduced ? 0 : RISE

        // One tick later, a restored scroll position is in place.
        gsap.delayedCall(0, () => {
          const hidden = gsap.utils
            .toArray<HTMLElement>(ITEM, root)
            .filter((item) => !hasReachedViewport(item))
          if (hidden.length === 0) return

          gsap.set(hidden, { opacity: 0, y })
          ScrollTrigger.batch(hidden, {
            start: (self) => getRevealStart(self.trigger ?? root),
            once: true,
            onEnter: (items) =>
              gsap.to(items, {
                opacity: 1,
                y: 0,
                duration: DURATION.rise,
                ease: EASE.rise,
                stagger: STAGGER,
                clearProps: "transform,opacity",
              }),
          })
        })

        // Keyboard focus must never land on hidden content.
        const showFocused = (event: FocusEvent) => {
          if (!(event.target instanceof Element)) return
          const item = event.target.closest(ITEM)
          if (!item) return
          gsap.killTweensOf(item)
          gsap.set(item, { clearProps: "transform,opacity" })
        }
        root.addEventListener("focusin", showFocused)
        return () => root.removeEventListener("focusin", showFocused)
      })
    },
    { scope: rootRef }
  )

  return <div ref={rootRef}>{children}</div>
}
