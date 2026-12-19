import type { CaseStudyDecisionsProps } from "./case-study.types"

export function CaseStudyDecisions({ decisions }: CaseStudyDecisionsProps) {
  return (
    <section
      aria-labelledby="decisions-title"
      className="grid gap-gutter-xl border-t py-section lg:grid-cols-12 lg:gap-gutter-lg"
    >
      <h2
        data-reveal
        id="decisions-title"
        className="font-display text-headline-lg-mobile md:text-headline-lg lg:col-span-4"
      >
        Technical decisions
      </h2>
      <div className="border-b lg:col-span-8">
        {decisions.map((decision) => (
          <div
            key={decision.title}
            data-reveal
            className="grid gap-gutter-sm border-t py-gutter-xl md:grid-cols-[2fr_3fr] md:gap-gutter-lg"
          >
            <h3 className="font-display text-title-md text-balance">
              {decision.title}
            </h3>
            <p className="text-body-md text-on-surface-muted">
              {decision.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
