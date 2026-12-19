import { RevealMask } from "@workspace/motion/reveal-mask"
import { ArrowRight } from "lucide-react"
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
  "(min-width: 1920px) 966px, (min-width: 1024px) 51vw, 100vw"

/**
 * Below `lg` each preview sits under its own row. From `lg` the previews share
 * one frame beside the list, and only the active one is visible. Switching
 * crossfades the frames while their content slides up.
 */
export function WorkRow({ project }: WorkRowProps) {
  const href = getProjectHref(project.slug)

  return (
    <>
      <Link
        href={href}
        data-reveal
        className="group/link relative block py-gutter-lg outline-offset-4 outline-ring focus-visible:outline-2 lg:mr-gutter-xl lg:h-full"
      >
        {/* Draws over the row's hairline, as far as the preview. */}
        <span
          aria-hidden
          className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-on-surface transition-[scale] duration-mask group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100 motion-reduce:transition-none lg:-right-gutter-xl lg:group-data-active/work:scale-x-100"
        />
        <div className="flex items-baseline justify-between gap-gutter-md">
          <h3 className="font-display text-headline-md transition-[color] motion-reduce:transition-none lg:text-on-surface-muted lg:group-data-active/work:text-on-surface">
            {project.name}
            <ArrowRight
              aria-hidden
              className="ml-gutter-md inline size-5 -translate-x-2 opacity-0 transition-[translate,opacity] duration-enter group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100 motion-reduce:transition-none"
            />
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
          <div className="h-full transition-[translate] duration-mask motion-reduce:transition-none lg:translate-y-gutter-lg lg:group-data-active/work:translate-y-0">
            <RevealMask className="h-full">
              <ProjectMediaSwitcher
                media={getPreviewMedia(project)}
                sizes={PREVIEW_SIZES}
              />
            </RevealMask>
          </div>
        </ViewTransition>
      </Link>
    </>
  )
}
