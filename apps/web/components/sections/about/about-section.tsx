import type { AboutSectionProps } from "./about-section.types"
import { getPortraitMedia, getTimeline } from "./about-section.utils"
import { PortraitSwitcher } from "./portrait-switcher"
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
        <div
          data-reveal
          className="aspect-3/4 w-full max-w-sm overflow-hidden rounded-sm border bg-surface-container lg:col-span-4 lg:max-w-none"
        >
          <PortraitSwitcher media={getPortraitMedia(person)} />
        </div>
        <div className="lg:col-span-8 lg:pl-gutter-xl">
          <h2
            data-reveal
            id="about-title"
            className="font-display text-headline-lg-mobile md:text-headline-lg"
          >
            About
          </h2>
          <div className="mt-gutter-lg grid max-w-3xl gap-gutter-md text-body-lg text-on-surface-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} data-reveal>
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-gutter-xl">
            <Timeline entries={getTimeline(experience, education)} />
          </div>
        </div>
      </div>
    </section>
  )
}
