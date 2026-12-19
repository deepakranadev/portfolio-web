"use client"

import { DURATION, EASE, STAGGER } from "@workspace/design-tokens/motion"
import { useRef } from "react"

import { gsap, SplitText } from "./lib/gsap"
import { useHeroEntrance } from "./lib/use-hero-entrance"
import type { SplitHeadlineProps } from "./split-headline.types"
import { getStartDelay } from "./split-headline.utils"

/**
 * Reveals a page's h1 line by line from behind a mask, once. With reduced
 * motion it fades in whole.
 */
export function SplitHeadline({
  trigger,
  children,
  id,
  className,
}: SplitHeadlineProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useHeroEntrance(
    headingRef,
    (heading, { isReduced, onSeen }) => {
      if (isReduced) {
        gsap.from(heading, {
          opacity: 0,
          duration: DURATION.rise,
          ease: EASE.rise,
          delay: getStartDelay(trigger),
          clearProps: "opacity",
          onComplete: onSeen,
        })
        return
      }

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
            ease: EASE.lift,
            delay: getStartDelay(trigger),
            stagger: STAGGER,
            onComplete: () => {
              self.revert()
              onSeen()
            },
          }),
      })
    },
    [children, trigger]
  )

  // Keyed by text so a revert never writes old copy into an updated heading.
  return (
    <h1
      key={children}
      ref={headingRef}
      id={id}
      className={className}
      data-hero-item=""
    >
      {children}
    </h1>
  )
}
