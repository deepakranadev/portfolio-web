import { DrawLines } from "@workspace/motion/draw-lines"

import type { DiagramFrameProps } from "./diagram-frame.types"

/** Diagrams lay themselves out from this container's width, not the screen's. */
export function DiagramFrame({ caption, children }: DiagramFrameProps) {
  return (
    <figure className="@container flex h-full flex-col gap-gutter-xl p-gutter-lg">
      <figcaption className="text-body-md text-on-surface-muted">
        {caption}
      </figcaption>
      <DrawLines className="flex flex-1 flex-col justify-center">
        {children}
      </DrawLines>
    </figure>
  )
}
