/** Cmd+K on a Mac, Ctrl+K elsewhere. */
export function isQuickNavShortcut(event: KeyboardEvent) {
  return (
    event.key.toLowerCase() === "k" &&
    (event.metaKey || event.ctrlKey) &&
    !event.altKey &&
    !event.shiftKey &&
    !event.repeat
  )
}
