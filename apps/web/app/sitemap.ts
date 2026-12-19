import type { MetadataRoute } from "next"

import { getProjectHref } from "@/content/project.utils"
import { site } from "@/content/site.utils"
import { getAbsoluteUrl } from "@/lib/site-url.utils"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...site.projects.map(({ slug }) => getProjectHref(slug))]
  return paths.map((path) => ({ url: getAbsoluteUrl(path) }))
}
