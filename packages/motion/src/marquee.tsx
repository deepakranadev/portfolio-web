import type { MarqueeProps } from "./marquee.types"

/**
 * Scrolls a list sideways forever in CSS alone. Hover or focus pauses it, so
 * keyboard and touch readers can stop it too. Styles and timing are in
 * styles.css.
 */
export function Marquee({ label, children, className }: MarqueeProps) {
  return (
    <div
      role="group"
      aria-label={label}
      tabIndex={0}
      data-marquee=""
      className={className}
    >
      <div data-marquee-track="">
        <ul data-marquee-list="">{children}</ul>
        <ul data-marquee-list="" aria-hidden>
          {children}
        </ul>
      </div>
    </div>
  )
}
