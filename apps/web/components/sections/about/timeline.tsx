import type { TimelineProps } from "./about-section.types"
import { formatPeriod } from "./about-section.utils"

export function Timeline({ entries }: TimelineProps) {
  return (
    <ol>
      {entries.map((entry) => (
        <li
          key={`${entry.organisation}-${entry.start}`}
          data-reveal
          className="grid gap-gutter-sm border-t py-gutter-lg md:grid-cols-[11rem_1fr] md:gap-gutter-lg lg:py-gutter-md"
        >
          <p className="font-mono text-mono-sm text-on-surface-muted tabular-nums md:pt-1.5">
            {formatPeriod(entry)}
          </p>
          <div>
            <h3 className="font-display text-title-md text-balance">
              {entry.title} · {entry.organisation}
            </h3>
            {entry.summary ? (
              <p className="mt-gutter-xs text-body-md text-on-surface-muted">
                {entry.summary}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
