/** How far right the last stage starts, as a share of the diagram's width. */
const MAX_INDENT_PERCENT = 56

export function getStageIndent(index: number, stageCount: number) {
  const step = MAX_INDENT_PERCENT / Math.max(1, stageCount - 1)
  return `${index * step}%`
}
