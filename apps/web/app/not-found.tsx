import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto flex min-h-[calc(100svh-11rem)] w-full max-w-page flex-col justify-center px-gutter-lg py-section outline-none md:px-page-margin"
    >
      <h1 className="font-display text-display-xl-mobile text-balance md:text-display-xl">
        Page not found
      </h1>
      <p className="mt-gutter-lg max-w-xl text-body-lg text-on-surface-muted">
        The link may be old, or the address may have a typo.
      </p>
      <Link
        href="/"
        className="mt-gutter-xl block w-fit rounded-sm bg-primary px-gutter-lg py-3.5 text-label-md text-primary-foreground outline-offset-4 outline-ring transition-[background-color] hover:bg-warm-bone focus-visible:outline-2"
      >
        Go to the home page
      </Link>
    </main>
  )
}
