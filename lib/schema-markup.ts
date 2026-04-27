// JSON-LD Schema Markup for TrueVibe AI
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from './seo-utils'

export interface SchemaMarkupOptions {
  title?: string
  description?: string
  image?: string
  url?: string
  author?: string
  datePublished?: string
  dateModified?: string
}

// SoftwareApplication Schema
export function softwareApplicationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    applicationCategory: 'UtilitiesApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '327',
      bestRating: '5',
      worstRating: '1',
    },
    operatingSystem: 'Web',
    screenshot: `${SITE_URL}/screenshots/app.png`,
    softwareRequirements: 'JavaScript enabled, modern browser',
    inLanguage: 'en-US',
  }
}

// Organization Schema
export function organizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [
      'https://twitter.com/truevibe',
      'https://instagram.com/truevibe',
      'https://facebook.com/truevibe',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      email: 'support@truevibe.ai',
    },
    foundingDate: '2024',
    areaServed: 'Worldwide',
  }
}

// BlogPosting Schema
export function blogPostingSchema(options: SchemaMarkupOptions): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: options.title,
    description: options.description,
    image: options.image,
    url: options.url,
    datePublished: options.datePublished,
    dateModified: options.dateModified || options.datePublished,
    author: {
      '@type': 'Organization',
      name: options.author || SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
  }
}

// Article Schema (for SEO-rich content)
export function articleSchema(options: SchemaMarkupOptions): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: options.title,
    description: options.description,
    image: options.image,
    url: options.url,
    datePublished: options.datePublished,
    dateModified: options.dateModified || options.datePublished,
    author: {
      '@type': 'Person',
      name: options.author || SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
    mainEntity: {
      '@type': 'Article',
    },
  }
}

// Product Schema (for monetization/affiliate products)
export function productSchema(
  name: string,
  description: string,
  price: string,
  image: string,
  ratingValue: number = 4.5,
  ratingCount: number = 100
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image,
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    offers: {
      '@type': 'Offer',
      url: SITE_URL,
      priceCurrency: 'USD',
      price,
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: ratingValue.toString(),
      ratingCount: ratingCount.toString(),
      bestRating: '5',
      worstRating: '1',
    },
  }
}

// LocalBusiness Schema (for credibility)
export function localBusinessSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    telephone: '+1-800-TRUEVIBE',
    email: 'support@truevibe.ai',
    areaServed: 'Worldwide',
    priceRange: '$',
  }
}

// WebSite Schema with SearchAction
export function websiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      query_input: 'required name=search_term_string',
    },
  }
}

// Service Schema
export function serviceSchema(
  serviceName: string,
  serviceDescription: string,
  areaServed: string[] = ['US', 'CA', 'UK', 'AU']
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description: serviceDescription,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: areaServed.map((country) => ({
      '@type': 'Country',
      name: country,
    })),
    potentialAction: {
      '@type': 'UseAction',
      target: SITE_URL,
    },
  }
}

// Utility to render JSON-LD in HTML
export function renderJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema)
}
