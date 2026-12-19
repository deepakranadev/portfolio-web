import type { CraftSectionProps } from "./craft-section.types"

export function CraftSection({ items }: CraftSectionProps) {
  return (
    <section
      aria-labelledby="craft-title"
      className="mx-auto w-full max-w-page px-gutter-lg py-section md:px-page-margin md:py-30"
    >
      <div className="grid gap-gutter-xl lg:grid-cols-12 lg:gap-gutter-lg">
        <h2
          data-reveal
          id="craft-title"
          className="font-display text-headline-lg-mobile md:text-headline-lg lg:col-span-5"
        >
          Engineering craft
        </h2>
        <div className="lg:col-span-7">
          {items.map((item) => (
            <div
              key={item.title}
              data-reveal
              className="grid gap-gutter-sm border-t py-gutter-xl md:grid-cols-[2fr_3fr] md:gap-gutter-lg"
            >
              <h3 className="font-display text-title-md">{item.title}</h3>
              <p className="text-body-md text-on-surface-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
