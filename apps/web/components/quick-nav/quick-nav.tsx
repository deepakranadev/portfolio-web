"use client"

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
import { useEffect, useState } from "react"

import { isQuickNavShortcut } from "./quick-nav-shortcut.utils"
import type { QuickNavProps } from "./quick-nav.types"

export function QuickNav({ groups }: QuickNavProps) {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!isQuickNavShortcut(event)) return
      event.preventDefault()
      setOpen((isOpen) => !isOpen)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  function go(href: string) {
    setOpen(false)
    router.push(href)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
                    className="py-gutter-sm text-body-md data-selected:bg-outline"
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
