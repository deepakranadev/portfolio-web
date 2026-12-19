import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = "image/png"

// ImageResponse cannot read CSS variables, so these repeat theme.css in
// packages/design-tokens. Change both together.
export const OG_COLORS = {
  surface: "#0a0a0b",
  onSurface: "#f4f1ea",
  onSurfaceMuted: "#adaba5",
  outline: "#31312c",
  vermilion: "#ff4d2e",
} as const

export const OG_FONTS = {
  display: "Red Hat Display",
  body: "Commissioner",
  mono: "Source Code Pro",
} as const

/** ImageResponse cannot read the WOFF2 files that next/font downloads. */
function readFont(file: string) {
  return readFile(join(process.cwd(), "assets/fonts", file))
}

export async function loadOgFonts() {
  const [display, body, mono] = await Promise.all([
    readFont("RedHatDisplay-Bold.ttf"),
    readFont("Commissioner-Regular.ttf"),
    readFont("SourceCodePro-Medium.ttf"),
  ])

  return [
    { name: OG_FONTS.display, data: display, weight: 700 as const },
    { name: OG_FONTS.body, data: body, weight: 400 as const },
    { name: OG_FONTS.mono, data: mono, weight: 500 as const },
  ]
}
