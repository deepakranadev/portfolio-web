import type * as z from "zod"

import type { siteSchema } from "./site.schema"

export type Site = z.infer<typeof siteSchema>
export type HeroContent = Site["hero"]
