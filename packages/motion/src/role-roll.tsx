"use client"

import { DURATION, EASE } from "@workspace/design-tokens/motion"
import { useRef, type CSSProperties } from "react"

import { gsap, useGSAP } from "./lib/gsap"
import { onIntroClear } from "./lib/intro"
import type { RoleRollProps } from "./role-roll.types"
import { getWheelFaces, ROLE_HOLD } from "./role-roll.utils"

/**
 * Turns the roles like a wheel, forever, once the intro has cleared. Hover
 * pauses it. It turns even with reduced motion, by the owner's decision
 * (docs/MOTION_SPEC.md). styles.css places each face from `--wheel-turn`.
 * The wheel is decoration: give assistive tech the roles as text beside it.
 */
export function RoleRoll({ roles, className }: RoleRollProps) {
  const wheelRef = useRef<HTMLSpanElement>(null)
  const turnRef = useRef<gsap.core.Timeline | null>(null)

  useGSAP(
    (context) => {
      const wheel = wheelRef.current
      if (!wheel || roles.length < 2) return

      return onIntroClear(() => {
        context.add(() => {
          const timeline = gsap.timeline({ repeat: -1 })
          roles.forEach((_, index) => {
            timeline.fromTo(
              wheel,
              { "--wheel-turn": index },
              {
                "--wheel-turn": index + 1,
                duration: DURATION.wheel,
                ease: EASE.sweep,
                immediateRender: false,
              },
              `+=${ROLE_HOLD}`
            )
          })
          turnRef.current = timeline
        })
      })
    },
    { scope: wheelRef, dependencies: [roles], revertOnUpdate: true }
  )

  const { contextSafe } = useGSAP({ scope: wheelRef })
  const setSpeed = contextSafe((timeScale: number) => {
    if (!turnRef.current) return
    gsap.to(turnRef.current, {
      timeScale,
      duration: DURATION.coast,
      ease: EASE.rise,
      overwrite: true,
    })
  })

  return (
    <span
      ref={wheelRef}
      aria-hidden
      data-role-wheel=""
      onPointerEnter={() => setSpeed(0)}
      onPointerLeave={() => setSpeed(1)}
      className={className}
    >
      {getWheelFaces(roles).map(({ index, role }) => (
        <span
          key={index}
          data-role=""
          style={{ "--face": index } as CSSProperties}
        >
          {role}
        </span>
      ))}
    </span>
  )
}
