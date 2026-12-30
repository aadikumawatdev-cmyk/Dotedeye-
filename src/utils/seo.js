import { useEffect } from 'react'

// TODO: Update SITE_URL with your live production domain before deployment.
export const SITE_URL = 'https://dotedeye.com'
export const SITE_NAME = 'Dotedeye Web Technology Pvt Ltd'

function upsertMetaTag(attributeName, attributeValue, content) {
  if (!content) return
  let tag = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attributeName, attributeValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertLinkTag(rel, href) {
  if (!href) return
  let link = document.head.querySelector(`link[rel="${rel}"]`)
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', rel)
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

function upsertJsonLd(id, data) {
  if (!data) return
  let script = document.head.querySelector(`script[type="application/ld+json"]#${id}`)
  if (!script) {
    script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = id
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
  }
}

export function buildBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path ? `${SITE_URL}${item.path}` : undefined,
    })),
  }
}

export function buildFaqSchema(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function applyPageSeo({
  title,
  description,
  canonicalPath = '/',
  robots = 'index, follow',
  ogType = 'website',
  structuredData = null,
}) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`

  if (title) {
    document.title = title
  }

  upsertMetaTag('name', 'description', description)
  upsertMetaTag('name', 'robots', robots)
  upsertLinkTag('canonical', canonicalUrl)

  upsertMetaTag('property', 'og:type', ogType)
  upsertMetaTag('property', 'og:site_name', SITE_NAME)
  upsertMetaTag('property', 'og:locale', 'en_US')
  upsertMetaTag('property', 'og:title', title)
  upsertMetaTag('property', 'og:description', description)
  upsertMetaTag('property', 'og:url', canonicalUrl)

  upsertMetaTag('name', 'twitter:card', 'summary_large_image')
  upsertMetaTag('name', 'twitter:title', title)
  upsertMetaTag('name', 'twitter:description', description)

  if (structuredData) {
    upsertJsonLd('page-jsonld', structuredData)
  }
}

export function usePageSeo(config) {
  const {
    title,
    description,
    canonicalPath = '/',
    robots = 'index, follow',
    ogType = 'website',
    structuredData = null,
  } = config

  useEffect(() => {
    applyPageSeo({
      title,
      description,
      canonicalPath,
      robots,
      ogType,
      structuredData,
    })
  }, [title, description, canonicalPath, robots, ogType, structuredData])
}
