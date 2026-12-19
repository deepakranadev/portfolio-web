import type { CaseStudySummaryProps } from "./case-study.types"

export function CaseStudySummary({ problem, solution }: CaseStudySummaryProps) {
  return (
    <div className="grid gap-gutter-xl border-t py-section md:grid-cols-2 md:gap-0">
      <section aria-labelledby="problem-title" className="md:pr-page-margin">
        <h2 id="problem-title" className="font-display text-headline-md">
          The problem
        </h2>
        <p className="mt-gutter-md text-body-lg text-on-surface-muted">
          {problem}
        </p>
      </section>
      <section
        aria-labelledby="solution-title"
        className="md:border-l md:pl-page-margin"
      >
        <h2 id="solution-title" className="font-display text-headline-md">
          What I built
        </h2>
        <p className="mt-gutter-md text-body-lg text-on-surface-muted">
          {solution}
        </p>
      </section>
    </div>
  )
}
