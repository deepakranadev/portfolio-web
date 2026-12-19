import type { WheelFace } from "./role-roll.types"

/** Seconds each role rests before the wheel turns. */
export const ROLE_HOLD = 1.4

/**
 * Every role, plus the last one before the first and the first two after the
 * last, so the wheel looks the same when a turn ends and the loop restarts.
 */
export function getWheelFaces(roles: readonly string[]): WheelFace[] {
  const faces: WheelFace[] = []
  for (let index = -1; index <= roles.length + 1; index++) {
    const role = roles[(index + roles.length) % roles.length]
    if (role !== undefined) faces.push({ index, role })
  }
  return faces
}
