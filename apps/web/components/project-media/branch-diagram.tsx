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
          <div className="border-b-2 border-vermilion pb-gutter-md @md:flex @md:flex-col @md:justify-end @md:pr-gutter-lg">
            <p className="text-body-md text-on-surface-muted">{input}</p>
            <p className="mt-gutter-xs font-display text-title-md text-balance @2xl:text-headline-md">
              {check}
            </p>
          </div>
        </div>
        <dl>
          {outcomes.map((outcome) => (
            <div
              key={outcome.when}
              className="group/outcome relative py-gutter-md pl-gutter-xl"
            >
              <dt className="font-display text-title-md">
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-px bg-on-surface-muted group-first/outcome:top-1/2 group-last/outcome:bottom-1/2"
                />
                <span
                  aria-hidden
                  className="absolute top-1/2 left-0 h-px w-gutter-md bg-on-surface-muted"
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
