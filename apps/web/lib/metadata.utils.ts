import type { Metadata } from "next"

import { getProjectHref } from "@/content/project.utils"
import type { Project, Site } from "@/content/site.types"

import { SITE_URL } from "./site-url.utils"

function getTitle({ meta, person }: Site) {
  return { default: meta.title, template: `%s — ${person.name}` }
}

export function getRootMetadata(site: Site): Metadata {
  return {
    metadataBase: SITE_URL,
    title: getTitle(site),
    description: site.meta.description,
    authors: [{ name: site.person.name }],
    twitter: { card: "summary_large_image" },
  }
}

export function getHomeMetadata(site: Site): Metadata {
  return {
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      siteName: site.person.name,
      locale: "en",
      title: site.meta.title,
      description: site.meta.description,
    },
  }
}

// Next.js replaces `openGraph` whole instead of merging it, so each page sets
// every field it needs.
export function getProjectMetadata(site: Site, project: Project): Metadata {
  const url = getProjectHref(project.slug)

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: site.person.name,
      locale: "en",
      title: { absolute: `${project.name} — ${site.person.name}` },
      description: project.summary,
    },
  }
}
