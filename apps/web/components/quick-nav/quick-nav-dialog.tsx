"use client"

import { useScrollLock } from "@workspace/motion/use-scroll-lock"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@workspace/ui/components/command"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@workspace/ui/components/dialog"
import { useRouter } from "next/navigation"

import type { QuickNavDialogProps } from "./quick-nav.types"

/** Loaded on first open, because most visitors never need it. */
export function QuickNavDialog({
  groups,
  open,
  onOpenChange,
}: QuickNavDialogProps) {
  const router = useRouter()
  useScrollLock(open)

  function go(href: string) {
    onOpenChange(false)
    router.push(href)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        data-lenis-prevent
        className="top-1/4 translate-y-0 p-0"
      >
        <DialogTitle className="sr-only">Quick navigation</DialogTitle>
        <Command>
          <CommandInput
            placeholder="Go to"
            aria-label="Go to"
            className="text-body-md"
          />
          <CommandList className="max-h-96">
            <CommandEmpty>No matches</CommandEmpty>
            {groups.map((group) => (
              <CommandGroup key={group.heading} heading={group.heading}>
                {group.items.map((item) => (
                  <CommandItem
                    key={item.href}
                    value={item.label}
                    onSelect={() => go(item.href)}
                    className="py-gutter-sm text-body-md -outline-offset-2 outline-ring data-selected:outline-2 data-selected:outline-solid"
                  >
                    {item.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
