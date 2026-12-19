import Image from "next/image"

import type { AboutSectionProps } from "./about-section.types"
import { getTimeline } from "./about-section.utils"
import { Timeline } from "./timeline"

export function AboutSection({
  person,
  about,
  experience,
  education,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="theme-raised -scroll-mt-(--header-height) border-t-2 border-t-vermilion bg-surface lg:flex lg:min-h-[calc(100dvh-6.875rem)] lg:items-center [:root:has(header_:focus-visible)_&]:scroll-mt-0"
    >
      <div className="mx-auto grid w-full max-w-page items-start gap-12 px-gutter-lg py-section md:px-page-margin lg:grid-cols-12 lg:gap-gutter-lg lg:py-12">
        <div className="lg:col-span-5 lg:pr-gutter-xl">
          <h2
            data-reveal
            id="about-title"
            className="font-display text-headline-lg-mobile md:text-headline-lg"
          >
            About
          </h2>
          <div className="mt-gutter-lg grid max-w-xl gap-gutter-md text-body-lg text-on-surface-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} data-reveal>
                {paragraph}
              </p>
            ))}
          </div>
          {person.portrait ? (
            <div data-reveal className="mt-gutter-xl max-w-xs">
              <Image
                {...person.portrait}
                alt={person.portrait.alt}
                sizes="320px"
                className="aspect-3/4 w-full rounded-sm border object-cover grayscale"
              />
            </div>
          ) : null}
        </div>
        <div className="lg:col-span-7">
          <Timeline entries={getTimeline(experience, education)} />
        </div>
      </div>
    </section>
  )
}
