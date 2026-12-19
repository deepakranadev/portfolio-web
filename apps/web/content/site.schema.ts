import * as z from "zod"

const text = z.string().trim().min(1)
const webUrl = z.url({ protocol: /^https$/ })

/** Each needs an icon in technology-icon.utils.ts; a missing one fails typecheck. */
const technologySchema = z.enum([
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Supabase",
  "Vitest",
  "Playwright",
])

const dateSchema = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, {
  error: "Dates are YYYY or YYYY-MM",
})

/** Compares at the coarser precision, so "2022-04" to "2022" is valid. */
function endsAfterStart({ start, end }: { start: string; end: string | null }) {
  if (end === null) return true
  const precision = Math.min(start.length, end.length)
  return end.slice(0, precision) >= start.slice(0, precision)
}

const period = { start: dateSchema, end: dateSchema.nullable() }
const periodError = { error: "end is before start", path: ["end"] }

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

/** A sample OpenLoby table. Totals and ranks are worked out, not typed in. */
const standingsSchema = z.strictObject({
  title: text,
  progress: text,
  /** Must say that the data is a sample. */
  caption: text,
  teams: z
    .array(
      z.strictObject({
        name: text,
        wins: z.int().nonnegative(),
        placement: z.int().nonnegative(),
        finishes: z.int().nonnegative(),
      })
    )
    .min(1),
})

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
  person: z.strictObject({
    name: text,
    email: z.email(),
    links: z.array(z.strictObject({ label: text, url: webUrl })),
    portrait: imageSchema.optional(),
  }),
  hero: z.strictObject({
    /** On the wheel after "I am". HTML without JavaScript shows the first. */
    roles: z.array(text).min(1),
    headline: text,
    body: text,
    cta: text,
    standings: standingsSchema,
  }),
  projects: z
    .array(projectSchema)
    .min(1)
    .refine(
      (projects) =>
        new Set(projects.map((project) => project.slug)).size ===
        projects.length,
      { error: "Project slugs must be unique" }
    ),
  skills: z
    .array(
      z.strictObject({ group: text, items: z.array(technologySchema).min(1) })
    )
    .min(1),
  craft: z.array(z.strictObject({ title: text, body: text })).min(1),
  about: z.strictObject({ paragraphs: z.array(text).min(1) }),
  experience: z
    .array(
      z
        .strictObject({
          organisation: text,
          role: text,
          summary: text.optional(),
          ...period,
        })
        .refine(endsAfterStart, periodError)
    )
    .min(1),
  education: z.array(
    z
      .strictObject({
        institution: text,
        qualification: text,
        summary: text,
        ...period,
      })
      .refine(endsAfterStart, periodError)
  ),
})
