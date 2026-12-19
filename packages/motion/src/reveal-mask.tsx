"use client"

import { DURATION } from "@workspace/design-tokens/motion"
import { useRef } from "react"

import { gsap, useGSAP } from "./lib/gsap"
import { MOTION_CONDITIONS } from "./lib/media.utils"
import { revealOnEnter, whenOffScreen } from "./lib/scroll-reveal"
import type { RevealMaskProps } from "./reveal-mask.types"

/**
 * Slides flagship media up from behind its own frame, once, on scroll. With
 * reduced motion it fades in place. Only for
 * the below-the-fold uses named in docs/MOTION_SPEC.md, never hero media.
 */
export function RevealMask({ children, className }: RevealMaskProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const frame = frameRef.current
      const content = contentRef.current
      if (!frame || !content) return

      const mm = gsap.matchMedia()
      mm.add(MOTION_CONDITIONS, (context) => {
        const hidden = context.conditions?.isReduced
          ? { opacity: 0 }
          : { yPercent: 100 }
        let tween: gsap.core.Tween | undefined

        whenOffScreen(frame, () => {
          tween = gsap.from(content, {
            ...hidden,
            duration: DURATION.mask,
            clearProps: "transform,opacity",
            scrollTrigger: revealOnEnter(frame),
          })
        })

        // Keyboard focus must never land on hidden content. Finish before kill:
        // killing first marks the tween done without rendering its end state.
        const finish = () => {
          tween?.progress(1)
          tween?.scrollTrigger?.kill()
        }
        frame.addEventListener("focusin", finish)
        return () => frame.removeEventListener("focusin", finish)
      })
    },
    { scope: frameRef }
  )

  return (
    <div ref={frameRef} className={className} data-reveal-mask="">
      <div ref={contentRef} className="h-full">
        {children}
      </div>
    </div>
  )
}
