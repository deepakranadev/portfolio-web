import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { getProjectHref } from "@/content/project.utils"

import type { NextProjectProps } from "./case-study.types"

export function NextProject({ project }: NextProjectProps) {
  return (
    <nav aria-label="Next project" className="border-t">
      <Link
        href={getProjectHref(project.slug)}
        className="group/next flex flex-wrap items-baseline justify-between gap-x-gutter-lg gap-y-gutter-sm py-gutter-xl outline-offset-4 outline-ring focus-visible:outline-2"
      >
        <span className="text-body-md text-on-surface-muted">Next project</span>
        <span className="inline-flex items-center gap-gutter-md font-display text-headline-md text-on-surface-muted transition-[color] group-hover/next:text-on-surface motion-reduce:transition-none">
          {project.name}
          <ArrowRight aria-hidden className="size-6" />
        </span>
      </Link>
    </nav>
  )
}
