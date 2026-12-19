import { notFound } from "next/navigation"
import { ImageResponse } from "next/og"

import { OgImage } from "@/components/og-image/og-image"
import {
  loadOgFonts,
  OG_CONTENT_TYPE,
  OG_SIZE,
} from "@/components/og-image/og-image.utils"
import { getProject } from "@/content/project.utils"
import { site } from "@/content/site.utils"

import type { CaseStudyPageProps } from "./page.types"

export const alt = `Project name and summary, case study by ${site.person.name}`
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export function generateStaticParams() {
  return site.projects.map(({ slug }) => ({ slug }))
}

export default async function Image({ params }: CaseStudyPageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  return new ImageResponse(
    <OgImage
      name={site.person.name}
      detail={project.year}
      headline={project.name}
      headlineSize={176}
      body={project.summary}
    />,
    { ...size, fonts: await loadOgFonts() }
  )
}
