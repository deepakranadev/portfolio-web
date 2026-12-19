import { HeroRise } from "@workspace/motion/hero-rise"
import { RoleRoll } from "@workspace/motion/role-roll"
import { SplitHeadline } from "@workspace/motion/split-headline"
import Link from "next/link"

import type { HeroSectionProps } from "./hero-section.types"
import { StandingsTable } from "./standings-table"

export function HeroSection({
  roles,
  headline,
  body,
  cta,
  standings,
}: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid w-full max-w-page items-center gap-12 px-gutter-lg py-section md:px-page-margin lg:grid-cols-12 lg:gap-gutter-lg lg:py-30"
    >
      <div className="lg:col-span-7">
        <HeroRise order={0}>
          <p className="font-display text-headline-lg-mobile text-on-surface-muted md:text-headline-lg">
            <span className="sr-only">I am {roles.join(", ")}</span>
            <span aria-hidden>I am </span>
            <RoleRoll
              roles={roles}
              className="cursor-pointer rounded-sm text-vermilion outline-offset-4 outline-ring focus-visible:outline-2"
            />
          </p>
        </HeroRise>
        <SplitHeadline
          trigger="load"
          id="hero-title"
          className="mt-gutter-xl font-display text-display-xl-mobile text-balance md:text-display-xl"
        >
          {headline}
        </SplitHeadline>
        <HeroRise order={4}>
          <p className="mt-gutter-lg max-w-xl text-body-lg text-balance text-on-surface-muted">
            {body}
          </p>
          <Link
            href="/#work"
            className="mt-gutter-xl block w-fit rounded-sm bg-primary px-gutter-lg py-3.5 text-label-md text-primary-foreground outline-offset-4 outline-ring transition-[background-color] hover:bg-warm-bone focus-visible:outline-2"
          >
            {cta}
          </Link>
        </HeroRise>
      </div>
      <HeroRise order={3} className="lg:col-span-5">
        <StandingsTable standings={standings} />
      </HeroRise>
    </section>
  )
}
