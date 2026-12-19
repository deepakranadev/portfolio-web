"use client"

import { DURATION, EASE } from "@workspace/design-tokens/motion"
import { useRef } from "react"

import {
  CLEAR_OFFSET,
  INTRO_SCRIPT,
  SWEEP_DURATION,
} from "./intro-loader.utils"
import { gsap, useGSAP } from "./lib/gsap"
import {
  clearIntro,
  getIntroState,
  isIntroCovering,
  setIntroState,
} from "./lib/intro"
import { MOTION_ALLOWED, MOTION_REDUCED } from "./lib/media.utils"

/**
 * A curtain over the landing page, once per session. Mount it first in <body>.
 * The page is fully rendered underneath, and styles.css removes the curtain on
 * its own if this script never runs.
 */
export function IntroLoader() {
  const curtainRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const curtain = curtainRef.current
      if (!curtain || getIntroState() === undefined) return

      const skip = () => {
        if (isIntroCovering()) clearIntro()
        setIntroState("done")
      }

      const mm = gsap.matchMedia()
      mm.add(MOTION_REDUCED, skip)
      mm.add(MOTION_ALLOWED, () => {
        const failsafeRan = getComputedStyle(curtain).visibility === "hidden"
        if (!isIntroCovering() || failsafeRan) {
          skip()
          return
        }

        setIntroState("running")
        gsap
          .timeline({ onComplete: () => setIntroState("done") })
          .fromTo(
            "[data-intro-sweep]",
            { scaleX: 0 },
            { scaleX: 1, duration: SWEEP_DURATION, ease: EASE.sweep }
          )
          .to(curtain, {
            yPercent: -100,
            duration: DURATION.mask,
            ease: EASE.lift,
          })
          .call(clearIntro, undefined, SWEEP_DURATION + CLEAR_OFFSET)
      })
    },
    { scope: curtainRef }
  )

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <div ref={curtainRef} data-intro-curtain="" aria-hidden>
        <div data-intro-sweep="" />
      </div>
    </>
  )
}
