import { Connector } from "./connector"
import { getSpineFlow } from "./connector.utils"
import { DiagramFrame } from "./diagram-frame"
import type { QueueDiagramProps } from "./project-media.types"

/** Several writers joining one lane before they reach the store. */
export function QueueDiagram({
  caption,
  writers,
  queue,
  rule,
  store,
}: QueueDiagramProps) {
  return (
    <DiagramFrame caption={caption}>
      <div className="grid gap-gutter-lg @md:grid-cols-[2fr_3fr] @md:items-center @md:gap-0">
        <ul className="font-display text-title-md">
          {writers.map((writer, index) => (
            <li
              key={writer}
              className="group/writer relative flex items-center gap-gutter-md py-gutter-md"
            >
              {writer}
              <Connector
                flow="right"
                step={0}
                className="h-px flex-1 text-on-surface-muted"
              />
              <Connector
                flow={getSpineFlow(index, writers.length, "inward")}
                step={1}
                className="absolute inset-y-0 right-0 w-px text-on-surface-muted group-first/writer:top-1/2 group-last/writer:bottom-1/2"
              />
            </li>
          ))}
        </ul>
        {/* From @md, equal rows put the accent line at the writers' midpoint. */}
        <div className="@md:grid @md:grid-rows-2 @md:self-stretch">
          <p className="hidden self-end pb-gutter-sm text-right font-display text-title-md @md:block">
            {store}
          </p>
          <div className="relative pt-4.5 @md:pl-gutter-lg">
            <Connector
              flow="right"
              step={2}
              weight={2}
              className="absolute inset-x-0 top-0 h-0.5 text-vermilion"
            />
            <p className="font-display text-headline-md text-balance">
              {queue}
            </p>
            <p className="mt-gutter-xs text-body-md text-on-surface-muted">
              {rule}
            </p>
            <p className="mt-gutter-lg font-display text-title-md @md:hidden">
              {store}
            </p>
          </div>
        </div>
      </div>
    </DiagramFrame>
  )
}
