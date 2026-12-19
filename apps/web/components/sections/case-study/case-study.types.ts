import type {
  CaseStudyContent,
  Project,
  ProjectImage,
  ProjectStatusContent,
} from "@/content/site.types"

export interface CaseStudyProps {
  project: Project
  nextProject: Project | undefined
}

export interface CaseStudyHeaderProps {
  project: Project
}

export interface CaseStudyHeroProps {
  slug: string
  image: ProjectImage
}

export interface CaseStudySummaryProps {
  problem: string
  solution: string
}

export interface CaseStudyDecisionsProps {
  decisions: CaseStudyContent["decisions"]
}

export interface NextProjectProps {
  project: Project
}

export interface ProjectStatusProps {
  status: ProjectStatusContent
}
