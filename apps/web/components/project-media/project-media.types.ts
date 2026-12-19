import type { ProjectArchitecture, ProjectImage } from "@/content/site.types"

export type ImageMedia = { kind: "image" } & ProjectImage

/** Everything that can fill a project frame. */
export type ProjectMedia = ImageMedia | ProjectArchitecture

export interface ProjectMediaSwitcherProps {
  media: ProjectMedia
  /** Passed to next/image; diagrams ignore it. */
  sizes: string
}

export type QueueDiagramProps = Extract<ProjectArchitecture, { kind: "queue" }>
export type BranchDiagramProps = Extract<
  ProjectArchitecture,
  { kind: "branch" }
>
export type StagesDiagramProps = Extract<
  ProjectArchitecture,
  { kind: "stages" }
>
