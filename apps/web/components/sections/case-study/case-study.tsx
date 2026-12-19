import { RevealMask } from "@workspace/motion/reveal-mask"

import { ProjectMediaSwitcher } from "@/components/project-media/project-media-switcher"

import { CaseStudyDecisions } from "./case-study-decisions"
import { CaseStudyHeader } from "./case-study-header"
import { CaseStudyHero } from "./case-study-hero"
import { CaseStudySummary } from "./case-study-summary"
import type { CaseStudyProps } from "./case-study.types"
import { getBodyMedia, getMediaKey } from "./case-study.utils"
import { NextProject } from "./next-project"

export function CaseStudy({ project, nextProject }: CaseStudyProps) {
  const { caseStudy } = project
  const [heroImage] = project.images

  return (
    <article className="mx-auto w-full max-w-page px-gutter-lg md:px-page-margin">
      <CaseStudyHeader project={project} />
      {heroImage ? (
        <CaseStudyHero slug={project.slug} image={heroImage} />
      ) : null}
      <CaseStudySummary
        problem={caseStudy.problem}
        solution={caseStudy.solution}
      />
      <div className="grid gap-gutter-xl pb-section">
        {getBodyMedia(project).map((media) => (
          <RevealMask
            key={getMediaKey(media)}
            className="rounded-sm border bg-surface-container"
          >
            <ProjectMediaSwitcher
              media={media}
              sizes="(min-width: 1920px) 1656px, 100vw"
            />
          </RevealMask>
        ))}
      </div>
      <CaseStudyDecisions decisions={caseStudy.decisions} />
      <section
        aria-labelledby="unfinished-title"
        className="grid gap-gutter-md border-t py-section lg:grid-cols-12 lg:gap-gutter-lg"
      >
        <h2
          data-reveal
          id="unfinished-title"
          className="font-display text-headline-md lg:col-span-4"
        >
          What&apos;s unfinished
        </h2>
        <p className="max-w-2xl text-body-lg text-on-surface-muted lg:col-span-8">
          {caseStudy.unfinished}
        </p>
      </section>
      {nextProject ? <NextProject project={nextProject} /> : null}
    </article>
  )
}
