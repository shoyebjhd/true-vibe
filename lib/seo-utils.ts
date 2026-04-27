// SEO utility functions for TrueVibe AI
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://truevibe.ai'
export const SITE_NAME = 'TrueVibe AI'
export const SITE_DESCRIPTION = 'Discover your perfect color palette with AI-powered personal color analysis. Find your seasonal color type and unlock your most flattering shades.'

// Primary keywords for SEO
export const PRIMARY_KEYWORDS = [
  'personal color analysis',
  'seasonal color analysis',
  'color palette generator',
  'seasonal color type',
  'undertone analysis',
  'virtual color consultant',
]

// Secondary keywords for long-tail SEO
export const SECONDARY_KEYWORDS = [
  'how to determine seasonal color type',
  'what colors flatter my skin tone',
  'best colors for my skin undertone',
  'spring summer autumn winter colors',
  'color analysis tool online',
  'AI color palette analyzer',
  'personal styling with colors',
  'complement skin tone with colors',
]

// Generate canonical URL
export function getCanonicalUrl(path: string = ''): string {
  return `${SITE_URL}${path}`
}

// Generate sitemap URL
export function generateSitemapUrl(paths: string[]): string {
  return paths
    .map((path) => `<url><loc>${SITE_URL}${path}</loc><lastmod>${new Date().toISOString()}</lastmod></url>`)
    .join('')
}

// Generate OG image URL for social sharing
export function getOGImageUrl(title: string, description?: string): string {
  const encodedTitle = encodeURIComponent(title)
  const encodedDesc = description ? encodeURIComponent(description) : ''
  return `${SITE_URL}/api/og?title=${encodedTitle}&description=${encodedDesc}`
}

// Get rich snippet data
export interface BreadcrumbItem {
  name: string
  url: string
}

export function generateBreadcrumbs(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

// Generate FAQ schema
export interface FAQItem {
  question: string
  answer: string
}

export function generateFAQSchema(faqs: FAQItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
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

// Generate HowTo schema
export interface HowToStep {
  name: string
  text: string
  image?: string
}

export function generateHowToSchema(
  title: string,
  description: string,
  steps: HowToStep[],
  image?: string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: title,
    description,
    image,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      image: step.image,
    })),
  }
}

// Generate review/rating schema
export function generateReviewSchema(
  name: string,
  author: string,
  rating: number,
  reviewBody: string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: {
      '@type': 'SoftwareApplication',
      name,
    },
    author: {
      '@type': 'Person',
      name: author,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: rating,
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody,
  }
}
