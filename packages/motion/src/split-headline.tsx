"use client"

import { DURATION } from "@workspace/design-tokens/motion"
import { useRef } from "react"

import { gsap, SplitText, useGSAP } from "./lib/gsap"
import { MOTION_ALLOWED, MOTION_REDUCED } from "./lib/media.utils"
import { revealOnEnter, whenOffScreen } from "./lib/scroll-reveal"
import type { SplitHeadlineProps } from "./split-headline.types"
import { getLineStagger, getStartDelay } from "./split-headline.utils"

/**
 * Reveals a heading line by line from behind a mask, once. `load` and
 * `page-enter` headings are hidden by styles.css until `data-ready` is set.
 */
export function SplitHeadline({
  as: Heading,
  trigger,
  children,
  id,
  className,
}: SplitHeadlineProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const seenRef = useRef(false)
  const isScroll = trigger === "scroll"

  useGSAP(
    () => {
      const heading = headingRef.current
      if (!heading) return

      const markSeen = () => {
        seenRef.current = true
        heading.dataset.ready = ""
      }

      const reveal = () => {
        heading.dataset.ready = ""
        SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          linesClass: "reveal-line",
          autoSplit: true,
          aria: "auto",
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 100,
              duration: DURATION.reveal,
              delay: getStartDelay(trigger),
              stagger: getLineStagger(self.lines.length),
              scrollTrigger: isScroll ? revealOnEnter(heading) : undefined,
              onComplete: () => {
                self.revert()
                markSeen()
              },
            }),
        })
      }

      const mm = gsap.matchMedia()
      mm.add(MOTION_REDUCED, markSeen)
      mm.add(MOTION_ALLOWED, () => {
        // The CSS failsafe may have shown the heading already: never hide it.
        const isShown = !isScroll && getComputedStyle(heading).opacity !== "0"
        if (seenRef.current || isShown) {
          markSeen()
          return
        }

        if (isScroll) whenOffScreen(heading, reveal)
        else reveal()

        return () => {
          if (!seenRef.current) delete heading.dataset.ready
        }
      })
    },
    {
      scope: headingRef,
      dependencies: [children, trigger],
      revertOnUpdate: true,
    }
  )

  // Keyed by text so a revert never writes old copy into an updated heading.
  return (
    <Heading
      key={children}
      ref={headingRef}
      id={id}
      className={className}
      data-hero-title={isScroll ? undefined : ""}
    >
      {children}
    </Heading>
  )
}
