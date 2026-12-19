"use client"

import { DURATION, EASE, STAGGER } from "@workspace/design-tokens/motion"
import { useRef } from "react"

import type { HeroRiseProps } from "./hero-rise.types"
import { gsap } from "./lib/gsap"
import { useHeroEntrance } from "./lib/use-hero-entrance"

/** Brings in the copy under the landing headline as its last line settles. */
export function HeroRise({ children, className }: HeroRiseProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useHeroEntrance(rootRef, (root, onSeen) => {
    gsap.from(root.children, {
      y: 16,
      opacity: 0,
      duration: DURATION.rise,
      ease: EASE.rise,
      delay: DURATION.rise,
      stagger: STAGGER,
      clearProps: "transform,opacity",
      onComplete: onSeen,
    })
  })

  return (
    <div ref={rootRef} data-hero-item="" className={className}>
      {children}
    </div>
  )
}
