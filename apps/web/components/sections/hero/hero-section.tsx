import { SplitHeadline } from "@workspace/motion/split-headline"
import Link from "next/link"

import type { HeroSectionProps } from "./hero-section.types"

export function HeroSection({ headline, body, cta }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto w-full max-w-page px-gutter-lg py-section md:px-page-margin md:py-30"
    >
      <SplitHeadline
        as="h1"
        trigger="load"
        id="hero-title"
        className="max-w-5xl font-display text-display-xl-mobile text-balance md:text-display-xl"
      >
        {headline}
      </SplitHeadline>
      <div className="mt-gutter-xl grid gap-gutter-lg md:mt-section md:grid-cols-12">
        <div className="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
          <p className="text-body-lg text-on-surface-muted">{body}</p>
          <Link
            href="/#work"
            className="mt-gutter-xl inline-block rounded-sm bg-primary px-gutter-lg py-3.5 text-label-md text-primary-foreground outline-offset-4 outline-ring transition-[background-color] hover:bg-warm-bone focus-visible:outline-2 motion-reduce:transition-none"
          >
            {cta}
          </Link>
        </div>
      </div>
    </section>
  )
}
