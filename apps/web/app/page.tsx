import { PageTransition } from "@workspace/motion/page-transition"

import { HeroSection } from "@/components/sections/hero/hero-section"
import { site } from "@/content/site.utils"

export default function Page() {
  return (
    <PageTransition>
      <main>
        <HeroSection {...site.hero} />
      </main>
    </PageTransition>
  )
}
