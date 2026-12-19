/**
 * Sticky `top` that pins an element when its end is reached: just under the
 * header if it fits there, otherwise higher by the part that has to scroll past.
 */
export function getPinTop(
  height: number,
  viewportHeight: number,
  headerHeight: number
) {
  return Math.min(headerHeight, viewportHeight - height)
}
