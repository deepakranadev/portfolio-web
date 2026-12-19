import { Connector } from "./connector"
import { getSpineFlow } from "./connector.utils"
import { DiagramFrame } from "./diagram-frame"
import type { BranchDiagramProps } from "./project-media.types"

/** One input, one check, then a different result for each case. */
export function BranchDiagram({
  caption,
  input,
  check,
  outcomes,
}: BranchDiagramProps) {
  return (
    <DiagramFrame caption={caption}>
      <div className="grid gap-gutter-lg @md:grid-cols-2 @md:gap-0">
        {/* From @md, equal rows put the accent line at the outcomes' midpoint. */}
        <div className="@md:grid @md:grid-rows-2">
          <div className="relative pb-4.5 @md:flex @md:flex-col @md:justify-end @md:pr-gutter-lg">
            <p className="text-body-md text-on-surface-muted">{input}</p>
            <p className="mt-gutter-xs font-display text-title-md text-balance @2xl:text-headline-md">
              {check}
            </p>
            <Connector
              flow="right"
              step={0}
              weight={2}
              className="absolute inset-x-0 bottom-0 h-0.5 text-vermilion"
            />
          </div>
        </div>
        <dl>
          {outcomes.map((outcome, index) => (
            <div
              key={outcome.when}
              className="group/outcome relative py-gutter-md pl-gutter-xl"
            >
              <dt className="font-display text-title-md">
                <Connector
                  flow={getSpineFlow(index, outcomes.length, "outward")}
                  step={1}
                  className="absolute inset-y-0 left-0 w-px text-on-surface-muted group-first/outcome:top-1/2 group-last/outcome:bottom-1/2"
                />
                <Connector
                  flow="right"
                  step={2}
                  className="absolute top-1/2 left-0 h-px w-gutter-md text-on-surface-muted"
                />
                {outcome.when}
              </dt>
              <dd className="text-body-md text-on-surface-muted">
                {outcome.then}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </DiagramFrame>
  )
}
