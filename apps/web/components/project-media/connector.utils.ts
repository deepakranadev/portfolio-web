import type { ConnectorFlow, ConnectorSegment } from "./connector.types"

function vertical(y1: string, y2: string): ConnectorSegment {
  return { x1: "50%", x2: "50%", y1, y2 }
}

/** Percentages, so a connector stretches with its box and never distorts. */
export function getConnectorSegments(flow: ConnectorFlow): ConnectorSegment[] {
  switch (flow) {
    case "right":
      return [{ x1: "0%", x2: "100%", y1: "50%", y2: "50%" }]
    case "down":
      return [vertical("0%", "100%")]
    case "up":
      return [vertical("100%", "0%")]
    case "inward":
      return [vertical("0%", "50%"), vertical("100%", "50%")]
    case "outward":
      return [vertical("50%", "0%"), vertical("50%", "100%")]
    default: {
      const unhandled: never = flow
      throw new Error(`Unhandled connector flow: ${String(unhandled)}`)
    }
  }
}

/**
 * Items in a column joined by one spine. Lines run from the outer items to the
 * middle (`inward`) or from the middle to the outer items (`outward`).
 */
export function getSpineFlow(
  index: number,
  count: number,
  direction: "inward" | "outward"
): ConnectorFlow {
  const isInward = direction === "inward"
  if (index === 0) return isInward ? "down" : "up"
  if (index === count - 1) return isInward ? "up" : "down"
  return direction
}
