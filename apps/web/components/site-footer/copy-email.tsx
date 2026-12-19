"use client"

import { Copy } from "lucide-react"
import { useEffect, useState } from "react"

import { COPY_MESSAGE_MS, getCopyMessage } from "./copy-email.utils"
import type { CopyEmailProps, CopyStatus } from "./site-footer.types"

export function CopyEmail({ email }: CopyEmailProps) {
  const [status, setStatus] = useState<CopyStatus>("idle")

  useEffect(() => {
    if (status === "idle") return
    const timer = setTimeout(() => setStatus("idle"), COPY_MESSAGE_MS)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-sm">
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${email}`}
        className="inline-flex cursor-pointer items-center gap-gutter-sm rounded-sm border px-3 py-3 font-mono text-mono-sm tracking-normal outline-offset-4 outline-ring transition-[border-color] select-text hover:border-on-surface-muted focus-visible:outline-2 motion-reduce:transition-none sm:px-gutter-md"
      >
        <Copy aria-hidden className="size-4 shrink-0" />
        {email}
      </button>
      <p role="status" className="text-body-md text-on-surface-muted">
        {getCopyMessage(status)}
      </p>
    </div>
  )
}
