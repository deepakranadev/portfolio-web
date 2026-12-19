import { NAV_ITEMS } from "@/components/site-header/site-header.utils"
import { getProjectHref } from "@/content/project.utils"
import type { Project } from "@/content/site.types"

import type { QuickNavGroup } from "./quick-nav.types"

export function getQuickNavGroups(projects: Project[]): QuickNavGroup[] {
  return [
    { heading: "Sections", items: NAV_ITEMS },
    {
      heading: "Projects",
      items: projects.map(({ name, slug }) => ({
        label: name,
        href: getProjectHref(slug),
      })),
    },
  ]
}
