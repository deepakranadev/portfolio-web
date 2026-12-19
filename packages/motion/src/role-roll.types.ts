export interface RoleRollProps {
  /** Rolled through in order. The last one stays, and is what HTML shows. */
  roles: readonly string[]
  className?: string
}
