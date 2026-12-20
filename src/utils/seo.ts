export const SITE_URL = 'https://gnon.top'
export const SITE_NAME = 'GN on Top'
export const DEFAULT_TITLE = 'GN on Top - GNanimates | 3D Artist, Animator & Programmer'
export const DEFAULT_DESCRIPTION =
  'Personal website and portfolio of GNanimates (GN / GNUI / GN68s) - 3D digital artist, Blockbench & Figura animator, game developer, and programmer.'
export const DEFAULT_IMAGE = `${SITE_URL}/icon.png`

export interface SeoMetaOptions {
  title?: string
  description?: string
  path?: string
  robots?: string
  ogType?: string
  image?: string
  imageAlt?: string
  twitterCard?: 'summary' | 'summary_large_image'
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function toAbsoluteUrl(urlOrPath: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) {
    return urlOrPath
  }
  const normalized = urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`
  return `${SITE_URL}${normalized}`
}

export function updateSeoMeta(options: SeoMetaOptions) {
  const fullTitle = options.title
    ? options.title.startsWith(SITE_NAME)
      ? options.title
      : `${SITE_NAME} - ${options.title}`
    : DEFAULT_TITLE

  const description = options.description || DEFAULT_DESCRIPTION
  const canonicalUrl = toAbsoluteUrl(options.path || '/')
  const robots = options.robots || 'index, follow'
  const ogType = options.ogType || 'website'
  const imageUrl = options.image ? toAbsoluteUrl(options.image) : DEFAULT_IMAGE
  const imageAlt = options.imageAlt || fullTitle
  const twitterCard =
    options.twitterCard || (options.image && options.image !== DEFAULT_IMAGE ? 'summary_large_image' : 'summary')

  document.title = fullTitle

  setMetaTag('name', 'description', description)
  setMetaTag('name', 'robots', robots)
  setCanonicalLink(canonicalUrl)

  setMetaTag('property', 'og:type', ogType)
  setMetaTag('property', 'og:site_name', SITE_NAME)
  setMetaTag('property', 'og:title', fullTitle)
  setMetaTag('property', 'og:description', description)
  setMetaTag('property', 'og:url', canonicalUrl)
  setMetaTag('property', 'og:image', imageUrl)
  setMetaTag('property', 'og:image:alt', imageAlt)

  setMetaTag('name', 'twitter:card', twitterCard)
  setMetaTag('name', 'twitter:title', fullTitle)
  setMetaTag('name', 'twitter:description', description)
  setMetaTag('name', 'twitter:image', imageUrl)
  setMetaTag('name', 'twitter:image:alt', imageAlt)
}
