import Link from "next/link"
import { ViewTransition } from "react"

import { ProjectMediaSwitcher } from "@/components/project-media/project-media-switcher"
import {
  getPreviewMedia,
  getProjectTransitionName,
} from "@/components/project-media/project-media.utils"
import { getProjectHref } from "@/content/project.utils"

import type { WorkRowProps } from "./selected-work-section.types"

const PREVIEW_SIZES =
  "(min-width: 1200px) 644px, (min-width: 1024px) 55vw, 100vw"

/**
 * Below `lg` each preview sits under its own row. From `lg` the previews share
 * one frame beside the list, and only the active one is visible.
 */
export function WorkRow({ project }: WorkRowProps) {
  const href = getProjectHref(project.slug)

  return (
    <>
      <Link
        href={href}
        className="block py-gutter-lg outline-offset-4 outline-ring focus-visible:outline-2 lg:mr-gutter-xl lg:h-full"
      >
        <div className="flex items-baseline justify-between gap-gutter-md">
          <h3 className="font-display text-headline-md transition-[color] motion-reduce:transition-none lg:text-on-surface-muted lg:group-data-active/work:text-on-surface">
            {project.name}
          </h3>
          <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums transition-[color] motion-reduce:transition-none lg:group-data-active/work:text-vermilion">
            {project.year}
          </span>
        </div>
        <p className="mt-gutter-sm text-body-md text-on-surface-muted">
          {project.summary}
        </p>
      </Link>
      {/* A larger pointer target for the row's link, which already names it. */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className="mb-gutter-xl block overflow-hidden rounded-sm border bg-surface-container transition-[opacity] duration-enter motion-reduce:transition-none lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:w-7/12 lg:border-b-0 lg:opacity-0 lg:group-data-active/work:pointer-events-auto lg:group-data-active/work:opacity-100"
      >
        <ViewTransition
          name={getProjectTransitionName(project.slug)}
          share="morph"
          default="none"
        >
          <div className="h-full">
            <ProjectMediaSwitcher
              media={getPreviewMedia(project)}
              sizes={PREVIEW_SIZES}
            />
          </div>
        </ViewTransition>
      </Link>
    </>
  )
}
