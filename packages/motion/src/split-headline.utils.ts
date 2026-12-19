import { DURATION } from "@workspace/design-tokens/motion"

import type { SplitHeadlineTrigger } from "./split-headline.types"

const LINE_STAGGER = 0.06
const MAX_TOTAL_STAGGER = 0.18

export function getLineStagger(lineCount: number) {
  return Math.min(LINE_STAGGER, MAX_TOTAL_STAGGER / Math.max(1, lineCount - 1))
}

export function getStartDelay(trigger: SplitHeadlineTrigger) {
  switch (trigger) {
    case "page-enter":
      return DURATION.state
    case "load":
    case "scroll":
      return 0
  }
}
