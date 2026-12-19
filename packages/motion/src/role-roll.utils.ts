/** Seconds each role rests before the next one rolls in. */
export const ROLE_HOLD = 0.3

/** Where a word sits, in line heights, when `active` fills the slot. */
export function getSlotOffset(index: number, active: number) {
  return (index - active) * 100
}
