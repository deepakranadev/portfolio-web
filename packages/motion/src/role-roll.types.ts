export interface RoleRollProps {
  /** Shown once in order, ending on the last. HTML without JavaScript shows the first. */
  roles: readonly string[]
  className?: string
}

export interface WheelFace {
  /** Position on the wheel. -2, -1 and `roles.length` are copies that hide the seam. */
  index: number
  role: string
}
