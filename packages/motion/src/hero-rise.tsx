"use client"

import { DURATION, EASE, STAGGER } from "@workspace/design-tokens/motion"
import { useRef } from "react"

import type { HeroRiseProps } from "./hero-rise.types"
import { gsap } from "./lib/gsap"
import { useHeroEntrance } from "./lib/use-hero-entrance"

const RISE = 32

/** Brings in the parts of the hero one by one, around its headline. */
export function HeroRise({ children, order, className }: HeroRiseProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useHeroEntrance(rootRef, (root, { isReduced, onSeen }) => {
    gsap.from(root.children, {
      y: isReduced ? 0 : RISE,
      opacity: 0,
      duration: DURATION.rise,
      ease: EASE.rise,
      delay: order * STAGGER,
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
