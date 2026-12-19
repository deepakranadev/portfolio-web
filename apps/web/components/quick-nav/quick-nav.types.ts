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

export interface QuickNavDialogProps extends QuickNavProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}
