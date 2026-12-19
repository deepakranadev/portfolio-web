import type { TechnologyIconProps } from "./technology-icon.types"
import { getTechnologyIconPath } from "./technology-icon.utils"

export function TechnologyIcon({ technology }: TechnologyIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="size-5 shrink-0"
    >
      <path d={getTechnologyIconPath(technology)} />
    </svg>
  )
}
