import { STAGGER } from "@workspace/design-tokens/motion"

import type { SplitHeadlineTrigger } from "./split-headline.types"

export function getStartDelay(trigger: SplitHeadlineTrigger) {
  switch (trigger) {
    case "page-enter":
    case "load":
      return STAGGER
  }
}
