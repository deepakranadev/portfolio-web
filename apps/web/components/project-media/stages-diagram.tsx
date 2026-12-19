import { Connector } from "./connector"
import { DiagramFrame } from "./diagram-frame"
import type { StagesDiagramProps } from "./project-media.types"
import { getStageIndent } from "./stages-diagram.utils"

/** Stages step to the right; the last one sits behind the gate. */
export function StagesDiagram({ caption, stages, gate }: StagesDiagramProps) {
  return (
    <DiagramFrame caption={caption}>
      <ol className="font-display text-title-md">
        {stages.map((stage, index) => (
          <li
            key={stage}
            style={{ marginInlineStart: getStageIndent(index, stages.length) }}
            className="relative pt-2.25 pb-gutter-lg last:pt-2.5 last:pb-0"
          >
            <Connector
              flow="right"
              step={index}
              weight={index === stages.length - 1 ? 2 : 1}
              className={
                index === stages.length - 1
                  ? "absolute inset-x-0 top-0 h-0.5 text-vermilion"
                  : "absolute inset-x-0 top-0 h-px text-on-surface-muted"
              }
            />
            {stage}
            {index === stages.length - 1 ? (
              <p className="font-sans text-body-md text-on-surface-muted">
                {gate}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </DiagramFrame>
  )
}
