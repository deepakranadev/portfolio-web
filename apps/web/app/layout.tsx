import {
  Commissioner,
  Red_Hat_Display,
  Source_Code_Pro,
} from "next/font/google"

import "@workspace/ui/globals.css"
import "@workspace/motion/styles.css"
import { IntroLoader } from "@workspace/motion/intro-loader"
import { SmoothScrollProvider } from "@workspace/motion/smooth-scroll-provider"
import { cn } from "@workspace/ui/lib/utils"

import { SiteFooter } from "@/components/site-footer/site-footer"
import { SiteHeader } from "@/components/site-header/site-header"
import { SkipLink } from "@/components/skip-link"
import { site } from "@/content/site.utils"
import { getRootMetadata } from "@/lib/metadata.utils"

const fontDisplay = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-face-display",
})

const fontBody = Commissioner({
  subsets: ["latin"],
  variable: "--font-face-body",
})

const fontMono = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-face-mono",
})

export const metadata = getRootMetadata(site)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "dark font-sans antialiased",
        fontDisplay.variable,
        fontBody.variable,
        fontMono.variable
      )}
    >
      <body>
        <IntroLoader
          name={site.person.name}
          everyLoad={process.env.NODE_ENV === "development"}
        />
        <SmoothScrollProvider>
          <SkipLink />
          <SiteHeader name={site.person.name} projects={site.projects} />
          {children}
          <SiteFooter email={site.person.email} links={site.person.links} />
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
