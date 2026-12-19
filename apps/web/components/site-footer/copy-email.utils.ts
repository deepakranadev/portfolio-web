import type { CopyStatus } from "./site-footer.types"

/** How long the result stays on screen. */
export const COPY_MESSAGE_MS = 4000

export function getCopyMessage(status: CopyStatus): string {
  switch (status) {
    case "idle":
      return ""
    case "copied":
      return "Copied"
    case "failed":
      return "Could not copy. Select the address instead."
    default: {
      const unhandled: never = status
      throw new Error(`Unhandled copy status: ${String(unhandled)}`)
    }
  }
}
