import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, getCanonicalUrl, getOGImageUrl, PRIMARY_KEYWORDS } from '@/lib/seo-utils'
import { softwareApplicationSchema, organizationSchema, websiteSchema } from '@/lib/schema-markup'
import { MotionProvider } from '@/context/motion-context'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-serif',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'TrueVibe AI | Personal Color & Style Analysis',
    template: '%s | TrueVibe AI',
  },
  description: SITE_DESCRIPTION,
  keywords: PRIMARY_KEYWORDS,
  authors: [
    {
      name: SITE_NAME,
      url: SITE_URL,
    },
  ],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'TrueVibe AI | Discover Your Perfect Color Palette',
    description: SITE_DESCRIPTION,
    images: [
      {
        url: getOGImageUrl('TrueVibe AI', SITE_DESCRIPTION),
        width: 1200,
        height: 630,
        alt: 'TrueVibe AI - Personal Color Analysis',
        type: 'image/jpeg',
      },
      {
        url: getOGImageUrl('TrueVibe AI', SITE_DESCRIPTION),
        width: 800,
        height: 600,
        alt: 'TrueVibe AI',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TrueVibe AI | Discover Your Perfect Color Palette',
    description: SITE_DESCRIPTION,
    images: [getOGImageUrl('TrueVibe AI', SITE_DESCRIPTION)],
    creator: '@truevibe',
    site: '@truevibe',
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: getCanonicalUrl(),
    languages: {
      'en-US': getCanonicalUrl('en-US'),
    },
  },
  generator: 'Next.js',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  category: 'Technology',
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F5F0' },
    { media: '(prefers-color-scheme: dark)', color: '#1C1917' },
  ],
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: 'light dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Schema markup data
  const schemas = [
    softwareApplicationSchema(),
    organizationSchema(),
    websiteSchema(),
  ]

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <head>
        {/* Preload critical fonts */}
        <link
          rel="preload"
          as="font"
          href="/fonts/playfair-display.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          href="/fonts/inter.woff2"
          crossOrigin="anonymous"
        />

        {/* DNS Prefetch for external resources */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* JSON-LD Schema Markup */}
        {schemas.map((schema, index) => (
          <Script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            strategy="afterInteractive"
          />
        ))}

        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <MotionProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </MotionProvider>
      </body>
    </html>
  )
}
