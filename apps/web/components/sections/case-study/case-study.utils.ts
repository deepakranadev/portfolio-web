import type { ProjectMedia } from "@/components/project-media/project-media.types"
import type { Project } from "@/content/site.types"

/** The diagram, then every image after the first, which is the page hero. */
export function getBodyMedia(project: Project): ProjectMedia[] {
  const images = project.images
    .slice(1)
    .map((image) => ({ kind: "image" as const, ...image }))
  return [project.architecture, ...images]
}

export function getMediaKey(media: ProjectMedia) {
  return media.kind === "image" ? media.src : media.kind
}
