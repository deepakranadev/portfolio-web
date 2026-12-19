import Image from "next/image"

import { BranchDiagram } from "./branch-diagram"
import type { ProjectMediaSwitcherProps } from "./project-media.types"
import { QueueDiagram } from "./queue-diagram"
import { StagesDiagram } from "./stages-diagram"

export function ProjectMediaSwitcher({
  media,
  sizes,
}: ProjectMediaSwitcherProps) {
  switch (media.kind) {
    case "image":
      return (
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={sizes}
          className="h-full w-full object-cover"
        />
      )
    case "queue":
      return <QueueDiagram {...media} />
    case "branch":
      return <BranchDiagram {...media} />
    case "stages":
      return <StagesDiagram {...media} />
    default: {
      const unhandled: never = media
      throw new Error(`Unhandled project media: ${JSON.stringify(unhandled)}`)
    }
  }
}
