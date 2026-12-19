import type { OgImageProps } from "./og-image.types"
import { OG_COLORS, OG_FONTS } from "./og-image.utils"

/** Rendered by ImageResponse, which supports inline styles and flexbox only. */
export function OgImage({
  name,
  headline,
  headlineSize,
  body,
  detail,
}: OgImageProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "0 72px 64px",
        backgroundColor: OG_COLORS.surface,
        color: OG_COLORS.onSurface,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 104,
          borderBottom: `1px solid ${OG_COLORS.outline}`,
        }}
      >
        <div
          style={{
            fontFamily: OG_FONTS.display,
            fontSize: 32,
            letterSpacing: -0.5,
          }}
        >
          {name}
        </div>
        {detail ? (
          <div
            style={{
              fontFamily: OG_FONTS.mono,
              fontSize: 26,
              color: OG_COLORS.onSurfaceMuted,
            }}
          >
            {detail}
          </div>
        ) : null}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontFamily: OG_FONTS.display,
            fontSize: headlineSize,
            lineHeight: 1,
            letterSpacing: headlineSize * -0.02,
            textWrap: "balance",
          }}
        >
          {headline}
        </div>
        <div
          style={{
            width: "100%",
            height: 4,
            margin: "44px 0 32px",
            backgroundColor: OG_COLORS.vermilion,
          }}
        />
        <div
          style={{
            maxWidth: 900,
            fontFamily: OG_FONTS.body,
            fontSize: 32,
            lineHeight: 1.4,
            color: OG_COLORS.onSurfaceMuted,
          }}
        >
          {body}
        </div>
      </div>
    </div>
  )
}
