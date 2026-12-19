import Link from "next/link"

import { QuickNav } from "@/components/quick-nav/quick-nav"
import { getQuickNavGroups } from "@/components/quick-nav/quick-nav.utils"

import type { SiteHeaderProps } from "./site-header.types"
import { NAV_ITEMS } from "./site-header.utils"

export function SiteHeader({ name, projects }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-5 border-b bg-surface [view-transition-name:site-header] has-focus-visible:z-20">
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-x-gutter-md px-gutter-lg py-gutter-sm md:px-page-margin md:py-gutter-md">
        <Link
          href="/"
          className="py-gutter-sm font-display text-title-md outline-offset-4 outline-ring focus-visible:outline-2"
        >
          {name}
        </Link>
        <QuickNav groups={getQuickNavGroups(projects)} />
        <nav aria-label="Main" className="basis-full md:basis-auto">
          <ul className="flex gap-x-gutter-md md:gap-x-gutter-xl">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-3 text-label-md text-on-surface-muted outline-offset-4 outline-ring transition-[color] hover:text-on-surface focus-visible:outline-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
