"use client"

import { DURATION, EASE } from "@workspace/design-tokens/motion"
import { useRef } from "react"

import type { IntroLoaderProps } from "./intro-loader.types"
import { BEAT, getIntroScript } from "./intro-loader.utils"
import { gsap, useGSAP } from "./lib/gsap"
import {
  clearIntro,
  getIntroState,
  isIntroCovering,
  setIntroState,
} from "./lib/intro"

function openCurtain() {
  return gsap
    .timeline({ onComplete: () => setIntroState("done") })
    .fromTo(
      "[data-intro-line]",
      { scaleX: 0 },
      { scaleX: 1, duration: DURATION.open, ease: EASE.open },
      0
    )
    .fromTo(
      "[data-intro-name]",
      // `y: 0` drops the CSS starting offset, which GSAP would add to its own.
      { yPercent: 110, y: 0 },
      { yPercent: 0, y: 0, duration: DURATION.reveal, ease: EASE.lift },
      BEAT.name
    )
    .to(
      "[data-intro-name]",
      { yPercent: 110, duration: DURATION.mask, ease: EASE.sweep },
      BEAT.nameOut
    )
    .to(
      "[data-intro-half=top]",
      { yPercent: -100, duration: DURATION.open, ease: EASE.open },
      BEAT.open
    )
    .to(
      "[data-intro-half=bottom]",
      { yPercent: 100, duration: DURATION.open, ease: EASE.open },
      BEAT.open
    )
    .call(clearIntro, undefined, BEAT.clear)
}

/**
 * Covers the landing page, then opens from the centre line. Mount it first in
 * <body>. The page is fully rendered underneath, and styles.css uncovers it if
 * this script never runs. It also plays with reduced motion, by the owner's
 * decision: the halves match the page, so only two thin lines are seen moving.
 */
export function IntroLoader({ name, everyLoad = false }: IntroLoaderProps) {
  const curtainRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const curtain = curtainRef.current
      if (!curtain || getIntroState() === undefined) return

      const failsafeRan = getComputedStyle(curtain).visibility === "hidden"
      if (!isIntroCovering() || failsafeRan) {
        if (isIntroCovering()) clearIntro()
        setIntroState("done")
        return
      }

      setIntroState("running")
      openCurtain()
    },
    { scope: curtainRef }
  )

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: getIntroScript(everyLoad) }} />
      <div ref={curtainRef} data-intro-curtain="" aria-hidden>
        <div data-intro-half="top">
          <div data-intro-mask="">
            <div data-intro-name="">{name}</div>
          </div>
          <div data-intro-line="" />
        </div>
        <div data-intro-half="bottom">
          <div data-intro-line="" />
        </div>
      </div>
    </>
  )
}
