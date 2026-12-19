import type { WheelFace } from "./role-roll.types"

/**
 * Seconds each role rests before the wheel turns. Four roles move for 4.7s in
 * total. Motion that starts by itself must end within 5s (WCAG 2.2.2).
 */
export const ROLE_HOLD = 1

/**
 * Every role, plus the last two before the first and the first one after the
 * last, so a replay from the resting role looks like one continuous turn.
 */
export function getWheelFaces(roles: readonly string[]): WheelFace[] {
  const faces: WheelFace[] = []
  for (let index = -2; index <= roles.length; index++) {
    const role = roles.at(index % roles.length)
    if (role !== undefined) faces.push({ index, role })
  }
  return faces
}
