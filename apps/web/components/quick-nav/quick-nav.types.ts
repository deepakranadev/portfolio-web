export interface QuickNavItem {
  label: string
  href: string
}

export interface QuickNavGroup {
  heading: string
  items: readonly QuickNavItem[]
}

export interface QuickNavProps {
  groups: readonly QuickNavGroup[]
}
