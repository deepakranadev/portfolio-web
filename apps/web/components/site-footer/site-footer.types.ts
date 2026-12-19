import type { Person } from "@/content/site.types"

export interface SiteFooterProps {
  email: Person["email"]
  links: Person["links"]
}

export interface CopyEmailProps {
  email: string
}

export type CopyStatus = "idle" | "copied" | "failed"
