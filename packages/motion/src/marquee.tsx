"use client"

import { DURATION, EASE } from "@workspace/design-tokens/motion"
import { useRef } from "react"

import { gsap, useGSAP } from "./lib/gsap"
import type { MarqueeProps } from "./marquee.types"

/**
 * Scrolls a list sideways forever in CSS. Hover or keyboard focus makes it
 * glide to a stop; without JavaScript, CSS pauses it at once. Styles and
 * timing are in styles.css.
 */
export function Marquee({ label, children, className }: MarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const setRateRef = useRef<((rate: number) => void) | null>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      const [loop] = trackRef.current?.getAnimations() ?? []
      if (!root || !loop) return
      // One tween for every hover. A new one each time would pile up.
      setRateRef.current = gsap.quickTo(loop, "playbackRate", {
        duration: DURATION.coast,
        ease: EASE.rise,
      })
      root.dataset.coast = ""
      return () => delete root.dataset.coast
    },
    { scope: rootRef }
  )

  function updateSpeed() {
    const isHeld = rootRef.current?.matches(":hover, :focus-visible")
    setRateRef.current?.(isHeld ? 0 : 1)
  }

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={label}
      tabIndex={0}
      data-marquee=""
      onPointerEnter={updateSpeed}
      onPointerLeave={updateSpeed}
      onFocus={updateSpeed}
      onBlur={updateSpeed}
      className={className}
    >
      <div ref={trackRef} data-marquee-track="">
        <ul data-marquee-list="">{children}</ul>
        <ul data-marquee-list="" aria-hidden>
          {children}
        </ul>
      </div>
    </div>
  )
}
