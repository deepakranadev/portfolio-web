import type { NavItem } from "./site-header.types"

// Rooted at "/" so the links also work from case study pages.
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "Craft", href: "/#craft" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
]
