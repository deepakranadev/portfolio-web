import { ArrowUpRight } from "lucide-react"

import type { ProjectStatusProps } from "./case-study.types"

export function ProjectStatus({ status }: ProjectStatusProps) {
  switch (status.kind) {
    case "in-development":
      return <p className="text-body-md">In development</p>
    case "live":
      return (
        <a
          href={status.url}
          className="inline-flex items-center gap-gutter-sm rounded-sm bg-primary px-gutter-lg py-3.5 text-label-md text-primary-foreground outline-offset-4 outline-ring transition-[background-color] hover:bg-warm-bone focus-visible:outline-2 motion-reduce:transition-none"
        >
          Visit {new URL(status.url).hostname}
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      )
    default: {
      const unhandled: never = status
      throw new Error(`Unhandled project status: ${JSON.stringify(unhandled)}`)
    }
  }
}
