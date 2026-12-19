import siteJson from "./site.json"
import { siteSchema } from "./site.schema"
import type { Site } from "./site.types"

/** Parsed once at module load, so invalid content fails the build. */
export const site: Site = siteSchema.parse(siteJson)
