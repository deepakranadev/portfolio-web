"use client"

import { useRef, type RefObject } from "react"

import { gsap, useGSAP } from "./gsap"
import { onIntroClear } from "./intro"
import { MOTION_ALLOWED, MOTION_REDUCED } from "./media.utils"

/**
 * Plays an above-the-fold entrance once, after the intro. The element needs
 * `data-hero-item`, which styles.css hides until `data-ready` is set here.
 * `play` must call `onSeen` when it ends.
 */
export function useHeroEntrance(
  ref: RefObject<HTMLElement | null>,
  play: (element: HTMLElement, onSeen: () => void) => void,
  dependencies: unknown[] = []
) {
  const seenRef = useRef(false)

  useGSAP(
    () => {
      const element = ref.current
      if (!element) return

      const markSeen = () => {
        seenRef.current = true
        element.dataset.ready = ""
      }

      const mm = gsap.matchMedia()
      mm.add(MOTION_REDUCED, markSeen)
      mm.add(MOTION_ALLOWED, (context) => {
        const stopWaiting = onIntroClear(() => {
          // The CSS failsafe may have shown it already: never hide it again.
          if (seenRef.current || getComputedStyle(element).opacity !== "0") {
            markSeen()
            return
          }
          element.dataset.ready = ""
          context.add(() => play(element, markSeen))
        })

        return () => {
          stopWaiting()
          if (!seenRef.current) delete element.dataset.ready
        }
      })
    },
    { scope: ref, dependencies, revertOnUpdate: true }
  )
}
