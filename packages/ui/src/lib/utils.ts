import { createCn } from "cn/config"

// Custom --text-* tokens. Without this, cn reads them as text colours and drops
// the size from `text-title-md text-on-surface`.
const TEXT_SIZES = [
  "display-xl",
  "display-xl-mobile",
  "headline-lg",
  "headline-lg-mobile",
  "headline-md",
  "title-md",
  "body-lg",
  "body-md",
  "label-md",
  "mono-sm",
]

export const cn = createCn({
  extend: { classGroups: { "font-size": [{ text: TEXT_SIZES }] } },
})
