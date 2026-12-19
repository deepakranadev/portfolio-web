import { Marquee } from "@workspace/motion/marquee"

import { TechnologyIcon } from "@/components/technology-icon/technology-icon"

import type { TechnologiesSectionProps } from "./technologies-section.types"

export function TechnologiesSection({ skills }: TechnologiesSectionProps) {
  const technologies = skills.flatMap(({ items }) => items)

  return (
    <section
      aria-labelledby="technologies-title"
      className="mx-auto w-full max-w-page px-gutter-lg pb-section md:px-page-margin md:pb-30"
    >
      <div className="border-t pt-section">
        <div className="flex flex-wrap items-baseline justify-between gap-x-gutter-lg gap-y-gutter-sm">
          <h2
            data-reveal
            id="technologies-title"
            className="font-display text-headline-lg-mobile md:text-headline-lg"
          >
            Technologies
          </h2>
          <p className="font-mono text-mono-sm text-on-surface-muted">
            {technologies.length} core tools
            <span className="pointer-coarse:hidden"> · hover to pause</span>
          </p>
        </div>
        <div data-reveal>
          <Marquee
            label="Technologies"
            className="mt-gutter-xl border-y py-gutter-lg"
          >
            {technologies.map((technology) => (
              <li
                key={technology}
                className="flex items-center gap-3 rounded-sm border bg-surface-container px-gutter-lg py-gutter-md font-display text-title-md whitespace-nowrap"
              >
                <TechnologyIcon technology={technology} />
                {technology}
              </li>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  )
}
