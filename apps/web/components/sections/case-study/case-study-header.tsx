import { SplitHeadline } from "@workspace/motion/split-headline"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import Link from "next/link"

import type { CaseStudyHeaderProps } from "./case-study.types"
import { ProjectStatus } from "./project-status"

export function CaseStudyHeader({ project }: CaseStudyHeaderProps) {
  return (
    <header className="pt-gutter-xl pb-section">
      <Link
        href="/#work"
        className="inline-flex items-center gap-gutter-sm py-3 text-label-md text-on-surface-muted outline-offset-4 outline-ring transition-[color] hover:text-on-surface focus-visible:outline-2 motion-reduce:transition-none"
      >
        <ArrowLeft aria-hidden className="size-4" />
        Selected work
      </Link>
      <div className="mt-gutter-xl grid gap-gutter-xl lg:grid-cols-12 lg:items-end lg:gap-gutter-lg">
        <div className="lg:col-span-7">
          <SplitHeadline
            as="h1"
            trigger="page-enter"
            className="font-display text-display-xl-mobile md:text-display-xl"
          >
            {project.name}
          </SplitHeadline>
          <p className="mt-gutter-md max-w-xl text-body-lg text-on-surface-muted">
            {project.summary}
          </p>
        </div>
        <div className="flex flex-col items-start gap-gutter-sm lg:col-span-4 lg:col-start-9">
          <p className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
            {project.year}
          </p>
          <ProjectStatus status={project.status} />
          <p className="text-body-md text-on-surface-muted">
            {project.stack.join(", ")}
          </p>
          {project.repository ? (
            <a
              href={project.repository}
              className="inline-flex items-center gap-gutter-xs py-3 font-mono text-mono-sm outline-offset-4 outline-ring hover:underline focus-visible:outline-2"
            >
              Source code
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          ) : null}
        </div>
      </div>
    </header>
  )
}
