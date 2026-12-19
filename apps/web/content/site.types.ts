import type * as z from "zod"

import type { siteSchema } from "./site.schema"

export type Site = z.infer<typeof siteSchema>
export type HeroContent = Site["hero"]

export type Project = Site["projects"][number]
export type ProjectStatusContent = Project["status"]
export type ProjectImage = Project["images"][number]
export type ProjectArchitecture = Project["architecture"]
export type CaseStudyContent = Project["caseStudy"]
