export interface RoleRollProps {
  /** Shown in order, then repeated. HTML without JavaScript shows the first. */
  roles: readonly string[]
  className?: string
}

export interface WheelFace {
  /** Position on the wheel. -1 and `roles.length` are copies that hide the seam. */
  index: number
  role: string
}
