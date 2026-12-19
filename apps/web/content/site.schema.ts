import * as z from "zod"

const text = z.string().trim().min(1)
const webUrl = z.url({ protocol: /^https$/ })

const statusSchema = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("in-development") }),
  z.strictObject({ kind: z.literal("live"), url: webUrl }),
])

const imageSchema = z.strictObject({
  src: text.startsWith("/"),
  alt: text,
  width: z.int().positive(),
  height: z.int().positive(),
})

const architectureSchema = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("queue"),
    caption: text,
    writers: z.array(text).min(2),
    queue: text,
    rule: text,
    store: text,
  }),
  z.strictObject({
    kind: z.literal("branch"),
    caption: text,
    input: text,
    check: text,
    outcomes: z.array(z.strictObject({ when: text, then: text })).min(2),
  }),
  z.strictObject({
    kind: z.literal("stages"),
    caption: text,
    stages: z.array(text).min(2),
    /** What must happen before the last stage can start. */
    gate: text,
  }),
])

const projectSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: text,
  summary: text,
  year: z.string().regex(/^\d{4}$/),
  status: statusSchema,
  stack: z.array(text).min(1),
  repository: webUrl.optional(),
  images: z.array(imageSchema),
  architecture: architectureSchema,
  caseStudy: z.strictObject({
    problem: text,
    solution: text,
    decisions: z.array(z.strictObject({ title: text, body: text })).min(1),
    unfinished: text,
  }),
})

export const siteSchema = z.strictObject({
  meta: z.strictObject({ title: text, description: text }),
  person: z.strictObject({ name: text }),
  hero: z.strictObject({ headline: text, body: text, cta: text }),
  projects: z
    .array(projectSchema)
    .min(1)
    .refine(
      (projects) =>
        new Set(projects.map((project) => project.slug)).size ===
        projects.length,
      { error: "Project slugs must be unique" }
    ),
})
