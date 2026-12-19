import type { Project } from "@/content/site.types"

import type { ProjectMedia } from "./project-media.types"

/** The landing preview: the first real image, or the architecture diagram. */
export function getPreviewMedia(project: Project): ProjectMedia {
  const [cover] = project.images
  return cover ? { kind: "image", ...cover } : project.architecture
}

/** Shared by the landing preview and the case study hero, so they can morph. */
export function getProjectTransitionName(slug: string) {
  return `project-${slug}`
}
