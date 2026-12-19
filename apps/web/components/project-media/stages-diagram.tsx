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
            className="border-t border-on-surface-muted pt-gutter-sm pb-gutter-lg last:border-t-2 last:border-vermilion last:pb-0"
          >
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
