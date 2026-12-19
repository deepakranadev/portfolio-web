import { CopyEmail } from "./copy-email"
import type { SiteFooterProps } from "./site-footer.types"

export function SiteFooter({ email, links }: SiteFooterProps) {
  return (
    <footer
      id="contact"
      aria-label="Contact"
      className="theme-raised relative z-10 border-t bg-surface"
    >
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-x-gutter-xl gap-y-gutter-md px-gutter-lg py-gutter-xl md:px-page-margin">
        <CopyEmail email={email} />
        <ul className="flex gap-x-gutter-xl">
          {links.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                className="block py-3 font-mono text-mono-sm text-on-surface-muted outline-offset-4 outline-ring transition-[color] hover:text-on-surface focus-visible:outline-2"
              >
                {link.label} <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
