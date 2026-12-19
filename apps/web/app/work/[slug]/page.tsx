import { PageTransition } from "@workspace/motion/page-transition"
import { RevealOnScroll } from "@workspace/motion/reveal-on-scroll"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CaseStudy } from "@/components/sections/case-study/case-study"
import { getNextProject, getProject } from "@/content/project.utils"
import { site } from "@/content/site.utils"
import { getProjectMetadata } from "@/lib/metadata.utils"

import type { CaseStudyPageProps } from "./page.types"

export const dynamicParams = false

export function generateStaticParams() {
  return site.projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  return getProjectMetadata(site, project)
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  return (
    <PageTransition>
      <main id="main" tabIndex={-1} className="outline-none">
        <RevealOnScroll>
          <CaseStudy project={project} nextProject={getNextProject(slug)} />
        </RevealOnScroll>
      </main>
    </PageTransition>
  )
}
