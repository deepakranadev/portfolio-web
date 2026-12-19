import * as z from "zod"

const text = z.string().trim().min(1)

export const siteSchema = z.strictObject({
  meta: z.strictObject({ title: text, description: text }),
  person: z.strictObject({ name: text }),
  hero: z.strictObject({ headline: text, body: text, cta: text }),
})
