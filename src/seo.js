// Search and social-sharing tags for each page. scripts/prerender.js writes them into the built HTML.
// Keep the facts here (phone, addresses, prices) in sync with what the pages say.
export const SITE_URL = 'https://sternlifeassistedliving.com'

const NAME = 'Stern Life Assisted Living'
const PHONE = '+1-240-610-3769'
const SHARE_IMAGE = `${SITE_URL}/share.jpg`

// Aim for titles under 60 characters and descriptions under 160, so search results don't cut them off.
const pages = {
  '/': {
    title: 'Assisted Living in Frederick, MD | Stern Life',
    description:
      'Small, home-like assisted living in Frederick, MD, with just seven residents per home. Personalized, dementia-friendly care 24/7. Call (240) 610-3769.',
  },
  '/our-team': {
    name: 'Our Team',
    title: 'Our Team & Care Philosophy | Stern Life Assisted Living',
    description:
      'Meet Rebecca Yeboah, BSN, and the caregivers at Stern Life in Frederick, MD. Over 15 years in senior care, consistent staff and direct access to leadership.',
  },
  '/services': {
    name: 'Services',
    title: 'Assisted Living Services in Frederick, MD | Stern Life',
    description:
      'Level 1–3 assisted living in Frederick, MD: 24/7 supervision, medication management, dementia-friendly care, respite care, and help with daily living.',
  },
  '/faq': {
    name: 'FAQ',
    title: 'Assisted Living FAQ: Costs, Care & Tours | Stern Life',
    description:
      'What does assisted living cost in Frederick, MD? Is dementia care available? Answers on monthly rates, care levels, licensing, respite care and visits.',
  },
  '/contact': {
    name: 'Contact Us',
    title: 'Contact Us & Schedule a Tour | Stern Life, Frederick, MD',
    description:
      'Call (240) 610-3769 or email Stern Life Assisted Living to ask a question or tour our homes on Thames Drive and Walnut Street in Frederick, MD.',
  },
  '/privacy-policy': {
    name: 'Privacy Notice',
    title: 'Privacy Notice | Stern Life Assisted Living',
    description:
      'How Stern Life Assisted Living collects, uses and shares personal information when you use our website and services, and the choices you have.',
  },
}

// Pages are served from folders, so the address without the trailing slash redirects to this one.
export const pageUrl = (path) => SITE_URL + (path === '/' ? '/' : `${path}/`)

const home = (id, street, price) => ({
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#${id}`,
  name: NAME,
  url: `${SITE_URL}/`,
  telephone: PHONE,
  image: SHARE_IMAGE,
  priceRange: `From ${price} per month`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: street,
    addressLocality: 'Frederick',
    addressRegion: 'MD',
    addressCountry: 'US',
  },
  parentOrganization: { '@id': `${SITE_URL}/#organization` },
})

// schema.org data, which tells search engines who and where the business is.
function structuredData(path) {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: NAME,
      alternateName: 'Stern Life',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      telephone: PHONE,
      email: 'enquiries@sternlifeassistedliving.com',
      areaServed: 'Frederick, MD',
      sameAs: ['https://www.instagram.com/sternlifeal'],
    },
  ]
  if (path === '/' || path === '/contact') {
    graph.push(home('thames-drive', '228 Thames Dr', '$4,500'), home('walnut-street', '903 Walnut St', '$5,000'))
  }
  if (path === '/') {
    graph.push({ '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'Stern Life', alternateName: NAME, url: `${SITE_URL}/` })
  } else {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: pages[path].name, item: pageUrl(path) },
      ],
    })
  }
  if (path === '/our-team') {
    graph.push({
      '@type': 'Person',
      name: 'Rebecca Yeboah',
      honorificSuffix: 'BSN',
      jobTitle: 'Assisted Living Manager',
      worksFor: { '@id': `${SITE_URL}/#organization` },
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function headTags(path) {
  if (!pages[path]) throw new Error(`Add a title and description for ${path} in src/seo.js`)
  const title = escape(pages[path].title)
  const description = escape(pages[path].description)
  const url = pageUrl(path)
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${NAME}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SHARE_IMAGE}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Caregiver helping two residents with a coloring activity" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    // "<" is escaped so the text can never close the script tag early.
    `<script type="application/ld+json">${JSON.stringify(structuredData(path)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}
