import { about, faq, seo, services, site } from './site'

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function structuredData() {
  const url = `${site.url}/`
  const image = `${site.url}/og.png`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${url}#site`,
        url,
        name: site.name,
        description: seo.description,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${url}#pessoa` },
      },
      {
        '@type': 'Person',
        '@id': `${url}#pessoa`,
        name: site.name,
        jobTitle: site.role,
        url,
        image,
        email: `mailto:${site.email}`,
        telephone: `+${site.whatsapp}`,
        sameAs: [site.linkedin, site.github],
        knowsAbout: about.stack.flatMap((group) => group.items),
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'Faculdade Líbano' },
          { '@type': 'CollegeOrUniversity', name: 'Estácio' },
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${url}#servico`,
        name: `${site.name} | Desenvolvimento de software`,
        description: seo.description,
        url,
        image: `${site.url}/og.png`,
        telephone: `+${site.whatsapp}`,
        email: site.email,
        areaServed: { '@type': 'Country', name: 'Brasil' },
        founder: { '@id': `${url}#pessoa` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Serviços',
          itemListElement: services.map((service) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: service.title, description: service.text },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  }
}

// Tudo o que vai dentro do <head> para buscadores e redes sociais.
export function buildHead() {
  const url = `${site.url}/`
  const image = `${site.url}/og.png`
  const json = JSON.stringify(structuredData()).replace(/</g, '\\u003c')

  return [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="description" content="${escape(seo.description)}" />`,
    `<meta name="keywords" content="${escape(seo.keywords.join(', '))}" />`,
    `<meta name="author" content="${escape(site.name)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="pt-BR" href="${url}" />`,
    site.googleSiteVerification &&
      `<meta name="google-site-verification" content="${escape(site.googleSiteVerification)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:title" content="${escape(seo.title)}" />`,
    `<meta property="og:description" content="${escape(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(`${site.name}: sistemas, automação e IA para empresas`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(seo.title)}" />`,
    `<meta name="twitter:description" content="${escape(seo.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${json}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}
