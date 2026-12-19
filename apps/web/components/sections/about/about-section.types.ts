import type {
  AboutContent,
  Education,
  Experience,
  Person,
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
  summary?: string
  start: string
  end: string | null
}

export interface TimelineProps {
  entries: TimelineEntry[]
}
