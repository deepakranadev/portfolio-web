import type { Project } from "@/content/site.types"

export interface NavItem {
  label: string
  href: string
}

export interface SiteHeaderProps {
  name: string
  projects: Project[]
}
