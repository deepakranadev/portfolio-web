import { cn } from "@workspace/ui/lib/utils"

import type { ConnectorProps } from "./connector.types"
import { getConnectorSegments } from "./connector.utils"

/** One diagram line. DrawLines animates it; without motion it is simply there. */
export function Connector({
  flow,
  step,
  weight = 1,
  className,
}: ConnectorProps) {
  return (
    <span aria-hidden className={cn("block", className)}>
      <svg className="block size-full overflow-visible">
        {getConnectorSegments(flow).map((segment) => (
          <line
            key={`${segment.y1}-${segment.y2}`}
            {...segment}
            pathLength={1}
            data-draw={step}
            stroke="currentColor"
            strokeWidth={weight}
          />
        ))}
      </svg>
    </span>
  )
}
