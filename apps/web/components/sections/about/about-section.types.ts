import type {
  AboutContent,
  Education,
  Experience,
  Person,
  ProjectImage,
} from "@/content/site.types"

export interface AboutSectionProps {
  person: Person
  about: AboutContent
  experience: Experience[]
  education: Education[]
}

export interface TimelineEntry {
  title: string
  organisation: string
  summary: string
  start: string
  end: string | null
}

export interface TimelineProps {
  entries: TimelineEntry[]
}

export type PortraitMedia =
  | { kind: "photo"; image: ProjectImage }
  | { kind: "placeholder"; initials: string }

export interface PortraitSwitcherProps {
  media: PortraitMedia
}
