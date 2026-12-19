"use client"

import { DURATION, EASE } from "@workspace/design-tokens/motion"
import { useRef, type CSSProperties } from "react"

import { gsap, useGSAP } from "./lib/gsap"
import { onIntroClear } from "./lib/intro"
import type { RoleRollProps } from "./role-roll.types"
import { getWheelFaces, ROLE_HOLD } from "./role-roll.utils"

/**
 * Turns through the roles like a wheel, once, when the intro has cleared, and
 * stays on the last one. Pressing it plays it again. It turns even with reduced
 * motion, by the owner's decision (docs/MOTION_SPEC.md). styles.css places each
 * face from `--wheel-turn`.
 */
export function RoleRoll({ roles, className }: RoleRollProps) {
  const wheelRef = useRef<HTMLButtonElement>(null)
  const turnRef = useRef<gsap.core.Timeline | null>(null)

  useGSAP(
    (context) => {
      const wheel = wheelRef.current
      if (!wheel || roles.length < 2) return

      return onIntroClear(() => {
        context.add(() => {
          const timeline = gsap.timeline()
          // -1 is a copy of the last role. Only a replay starts from there, so
          // it rolls on from where the wheel rests instead of jumping.
          for (let turn = -1; turn < roles.length - 1; turn++) {
            timeline.fromTo(
              wheel,
              { "--wheel-turn": turn },
              {
                "--wheel-turn": turn + 1,
                duration: DURATION.wheel,
                ease: EASE.sweep,
                immediateRender: false,
              },
              turn === -1 ? 0 : `+=${ROLE_HOLD}`
            )
          }
          timeline.play(DURATION.wheel)
          turnRef.current = timeline
        })
      })
    },
    { scope: wheelRef, dependencies: [roles], revertOnUpdate: true }
  )

  function replay() {
    const timeline = turnRef.current
    if (!timeline || timeline.isActive()) return
    timeline.restart()
  }

  return (
    <button
      ref={wheelRef}
      type="button"
      aria-label={`${roles.at(-1)}, replay roles`}
      data-role-wheel=""
      onClick={replay}
      className={className}
    >
      {getWheelFaces(roles).map(({ index, role }) => (
        <span
          key={index}
          aria-hidden
          data-role=""
          style={{ "--face": index } as CSSProperties}
        >
          {role}
        </span>
      ))}
    </button>
  )
}
