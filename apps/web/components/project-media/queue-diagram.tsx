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
          {writers.map((writer) => (
            <li
              key={writer}
              className="group/writer relative flex items-center gap-gutter-md py-gutter-md after:h-px after:flex-1 after:bg-on-surface-muted"
            >
              {writer}
              <span
                aria-hidden
                className="absolute inset-y-0 right-0 w-px bg-on-surface-muted group-first/writer:top-1/2 group-last/writer:bottom-1/2"
              />
            </li>
          ))}
        </ul>
        {/* From @md, equal rows put the accent line at the writers' midpoint. */}
        <div className="@md:grid @md:grid-rows-2 @md:self-stretch">
          <p className="hidden self-end pb-gutter-sm text-right font-display text-title-md @md:block">
            {store}
          </p>
          <div className="border-t-2 border-vermilion pt-gutter-md @md:pl-gutter-lg">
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
