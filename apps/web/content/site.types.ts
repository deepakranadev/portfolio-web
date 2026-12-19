import type * as z from "zod"

import type { siteSchema } from "./site.schema"

export type Site = z.infer<typeof siteSchema>
export type HeroContent = Site["hero"]
export type Standings = HeroContent["standings"]
export type StandingsTeam = Standings["teams"][number]

export type Project = Site["projects"][number]
export type ProjectStatusContent = Project["status"]
export type ProjectImage = Project["images"][number]
export type ProjectArchitecture = Project["architecture"]
export type CaseStudyContent = Project["caseStudy"]

export type Person = Site["person"]
export type SkillGroup = Site["skills"][number]
export type Technology = SkillGroup["items"][number]
export type CraftItem = Site["craft"][number]
export type AboutContent = Site["about"]
export type Experience = Site["experience"][number]
export type Education = Site["education"][number]
