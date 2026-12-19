import { CoverScroll } from "@workspace/motion/cover-scroll"
import { PageTransition } from "@workspace/motion/page-transition"
import { RevealOnScroll } from "@workspace/motion/reveal-on-scroll"

import { AboutSection } from "@/components/sections/about/about-section"
import { CraftSection } from "@/components/sections/craft/craft-section"
import { HeroSection } from "@/components/sections/hero/hero-section"
import { SelectedWorkSection } from "@/components/sections/selected-work/selected-work-section"
import { TechnologiesSection } from "@/components/sections/technologies/technologies-section"
import { site } from "@/content/site.utils"
import { getHomeMetadata } from "@/lib/metadata.utils"

export const metadata = getHomeMetadata(site)

export default function Page() {
  return (
    <PageTransition>
      <main id="main" tabIndex={-1} className="outline-none">
        <RevealOnScroll>
          <HeroSection {...site.hero} />
          <TechnologiesSection skills={site.skills} />
          <SelectedWorkSection projects={site.projects} />
          <CoverScroll id="craft" behind={<CraftSection items={site.craft} />}>
            <AboutSection
              person={site.person}
              about={site.about}
              experience={site.experience}
              education={site.education}
            />
          </CoverScroll>
        </RevealOnScroll>
      </main>
    </PageTransition>
  )
}
