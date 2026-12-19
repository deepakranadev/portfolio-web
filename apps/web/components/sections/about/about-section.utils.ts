import type { Education, Experience, Person } from "@/content/site.types"

import type { PortraitMedia, TimelineEntry } from "./about-section.types"

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

/** "2026-07" becomes "Jul 2026"; "2026" stays as it is. */
function formatDate(date: string) {
  const [year, month] = date.split("-")
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : date
}

export function formatPeriod({
  start,
  end,
}: Pick<TimelineEntry, "start" | "end">) {
  return `${formatDate(start)} – ${end === null ? "Present" : formatDate(end)}`
}

/** Jobs, esports and education in one list, latest start first. */
export function getTimeline(
  experience: Experience[],
  education: Education[]
): TimelineEntry[] {
  const entries: TimelineEntry[] = [
    ...experience.map(({ role, ...rest }) => ({ title: role, ...rest })),
    ...education.map(({ qualification, institution, ...rest }) => ({
      title: qualification,
      organisation: institution,
      ...rest,
    })),
  ]
  return entries.sort((a, b) => b.start.localeCompare(a.start))
}

export function getPortraitMedia({ name, portrait }: Person): PortraitMedia {
  if (portrait) return { kind: "photo", image: portrait }

  const initials = name
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .join("")
  return { kind: "placeholder", initials }
}
