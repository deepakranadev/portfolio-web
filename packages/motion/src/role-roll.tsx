"use client"

import { DURATION, EASE } from "@workspace/design-tokens/motion"
import { useRef } from "react"

import { gsap, useGSAP } from "./lib/gsap"
import { MOTION_ALLOWED } from "./lib/media.utils"
import { useHeroEntrance } from "./lib/use-hero-entrance"
import type { RoleRollProps } from "./role-roll.types"
import { getSlotOffset, ROLE_HOLD } from "./role-roll.utils"

function rollRoles(slot: HTMLElement, onComplete?: () => void) {
  const words = gsap.utils.toArray<HTMLElement>("[data-role]", slot)
  // Set now, not on the timeline's first tick, or the last role would flash.
  gsap.set(words, {
    visibility: "visible",
    yPercent: (index: number) => getSlotOffset(index, 0),
  })
  const timeline = gsap.timeline({
    defaults: { duration: DURATION.mask, ease: EASE.lift },
    onComplete,
  })
  words.slice(1).forEach((_, step) => {
    timeline.to(
      words,
      { yPercent: (index: number) => getSlotOffset(index, step + 1) },
      `+=${ROLE_HOLD}`
    )
  })
  return timeline
}

/**
 * Rolls through the roles once and settles on the last. A click replays it.
 * With reduced motion the last role is simply there and the click does nothing.
 * The roll is decoration: give assistive tech the roles as text beside it.
 */
export function RoleRoll({ roles, className }: RoleRollProps) {
  const slotRef = useRef<HTMLSpanElement>(null)
  const rollRef = useRef<gsap.core.Timeline | null>(null)

  useHeroEntrance(
    slotRef,
    (slot, onSeen) => {
      rollRef.current = rollRoles(slot, onSeen)
    },
    [roles]
  )

  const { contextSafe } = useGSAP({ scope: slotRef })
  const replay = contextSafe(() => {
    const slot = slotRef.current
    if (!slot || rollRef.current?.isActive()) return
    if (!window.matchMedia(MOTION_ALLOWED).matches) return
    rollRef.current = rollRoles(slot)
  })

  return (
    <span
      ref={slotRef}
      aria-hidden
      data-role-slot=""
      data-hero-item=""
      onClick={replay}
      className={className}
    >
      {roles.map((role) => (
        <span key={role} data-role="">
          {role}
        </span>
      ))}
    </span>
  )
}
