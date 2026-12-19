import Image from "next/image"

import type { PortraitSwitcherProps } from "./about-section.types"

export function PortraitSwitcher({ media }: PortraitSwitcherProps) {
  switch (media.kind) {
    case "photo":
      return (
        <Image
          {...media.image}
          alt={media.image.alt}
          sizes="(min-width: 1920px) 536px, (min-width: 1024px) 29vw, 384px"
          className="size-full object-cover grayscale"
        />
      )
    case "placeholder":
      return (
        <div
          aria-hidden
          className="flex size-full items-end p-gutter-lg font-display text-headline-lg text-on-surface-muted"
        >
          {media.initials}
        </div>
      )
    default: {
      const unhandled: never = media
      throw new Error(`Unhandled portrait: ${JSON.stringify(unhandled)}`)
    }
  }
}
