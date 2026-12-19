import { DURATION } from "@workspace/design-tokens/motion"

import type { SplitHeadlineTrigger } from "./split-headline.types"

export function getStartDelay(trigger: SplitHeadlineTrigger) {
  switch (trigger) {
    case "page-enter":
      return DURATION.state
    case "load":
      return 0
  }
}
