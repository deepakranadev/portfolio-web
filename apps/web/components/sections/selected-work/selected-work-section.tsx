import { SplitHeadline } from "@workspace/motion/split-headline"

import type { SelectedWorkSectionProps } from "./selected-work-section.types"
import { WorkList, WorkListItem } from "./work-list"
import { WorkRow } from "./work-row"

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  const [first] = projects
  if (!first) throw new Error("Selected work needs at least one project")

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto w-full max-w-page px-gutter-lg pb-section md:px-page-margin md:pb-30"
    >
      <div className="border-t pt-section">
        <SplitHeadline
          as="h2"
          trigger="scroll"
          id="work-title"
          className="font-display text-headline-lg-mobile md:text-headline-lg"
        >
          Selected work
        </SplitHeadline>
        <div className="mt-gutter-xl">
          <WorkList initialSlug={first.slug}>
            {projects.map((project) => (
              <WorkListItem key={project.slug} slug={project.slug}>
                <WorkRow project={project} />
              </WorkListItem>
            ))}
          </WorkList>
        </div>
      </div>
    </section>
  )
}
