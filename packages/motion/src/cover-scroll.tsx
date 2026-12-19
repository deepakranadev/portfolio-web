"use client"

import { useEffect, useRef } from "react"

import type { CoverScrollProps } from "./cover-scroll.types"
import { getPinTop } from "./cover-scroll.utils"

/**
 * One section holds still while the next slides up over it and the header. This is CSS
 * `position: sticky`, so the reader's own scrolling drives it and nothing is
 * animated. Without JavaScript the sections simply follow each other.
 */
export function CoverScroll({ id, behind, children }: CoverScrollProps) {
  const behindRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = behindRef.current
    if (!element) return

    const pin = () => {
      // The page reserves the sticky header's height as scroll padding.
      const { scrollPaddingTop } = getComputedStyle(document.documentElement)
      const top = getPinTop(
        element.offsetHeight,
        window.innerHeight,
        parseFloat(scrollPaddingTop) || 0
      )
      element.style.position = "sticky"
      element.style.top = `${top}px`
    }
    const observer = new ResizeObserver(pin)
    observer.observe(element)
    window.addEventListener("resize", pin)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", pin)
    }
  }, [])

  return (
    <div id={id}>
      <div ref={behindRef}>{behind}</div>
      <div className="relative z-10">{children}</div>
    </div>
  )
}
