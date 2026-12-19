import { ImageResponse } from "next/og"

import { OgImage } from "@/components/og-image/og-image"
import {
  loadOgFonts,
  OG_CONTENT_TYPE,
  OG_SIZE,
} from "@/components/og-image/og-image.utils"
import { site } from "@/content/site.utils"

export const alt = `${site.person.name}: ${site.hero.headline}`
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function Image() {
  return new ImageResponse(
    <OgImage
      name={site.person.name}
      headline={site.hero.headline}
      headlineSize={104}
      body={site.hero.body}
    />,
    { ...size, fonts: await loadOgFonts() }
  )
}
