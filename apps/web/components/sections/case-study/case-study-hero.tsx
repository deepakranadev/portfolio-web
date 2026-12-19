import Image from "next/image"
import { ViewTransition } from "react"

import { getProjectTransitionName } from "@/components/project-media/project-media.utils"

import type { CaseStudyHeroProps } from "./case-study.types"

/** Above the fold: loaded early and never animated on load. */
export function CaseStudyHero({ slug, image }: CaseStudyHeroProps) {
  return (
    <div className="mb-section overflow-hidden rounded-sm border">
      <ViewTransition
        name={getProjectTransitionName(slug)}
        share="morph"
        default="none"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1920px) 1656px, 100vw"
          className="h-auto w-full"
        />
      </ViewTransition>
    </div>
  )
}
