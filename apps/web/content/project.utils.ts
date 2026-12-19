import type { Project } from "./site.types"
import { site } from "./site.utils"

export function getProject(slug: string): Project | undefined {
  return site.projects.find((project) => project.slug === slug)
}

/** The project after this one in display order, wrapping to the first. */
export function getNextProject(slug: string): Project | undefined {
  const index = site.projects.findIndex((project) => project.slug === slug)
  const next = site.projects[index + 1] ?? site.projects[0]
  return next?.slug === slug ? undefined : next
}

export function getProjectHref(slug: string) {
  return `/work/${slug}`
}
