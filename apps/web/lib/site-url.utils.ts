const LOCAL_URL = "http://localhost:3000"

/**
 * The public origin for canonical links, Open Graph tags and the sitemap.
 * `SITE_URL` wins. Vercel sets the other variable to the production domain.
 */
function getSiteUrl(): URL {
  const explicit = process.env.SITE_URL
  if (explicit) return new URL(explicit)

  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercelDomain) return new URL(`https://${vercelDomain}`)

  return new URL(LOCAL_URL)
}

export const SITE_URL = getSiteUrl()

export function getAbsoluteUrl(path: string) {
  return new URL(path, SITE_URL).href
}
