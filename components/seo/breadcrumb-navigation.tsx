'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronRight, Home } from 'lucide-react'
import { generateBreadcrumbs, type BreadcrumbItem } from '@/lib/seo-utils'
import Script from 'next/script'

interface BreadcrumbNavProps {
  items: BreadcrumbItem[]
}

export function BreadcrumbNavigation({ items }: BreadcrumbNavProps) {
  // Generate and render breadcrumb schema
  const breadcrumbSchema = generateBreadcrumbs(items)

  return (
    <>
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        strategy="afterInteractive"
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-6 py-4 border-b border-border"
      >
        <motion.ol
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center gap-2"
        >
          {/* Home */}
          <li>
            <Link href="/" className="flex items-center gap-2 text-gold hover:text-gold/80 transition-colors">
              <Home className="w-4 h-4" />
              <span className="sr-only">Home</span>
            </Link>
          </li>

          {/* Breadcrumb items */}
          {items.map((item, index) => (
            <motion.li
              key={item.url}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-2"
            >
              <ChevronRight className="w-4 h-4 text-stone/40" />
              {index === items.length - 1 ? (
                <span className="text-charcoal font-medium" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link href={item.url} className="text-stone hover:text-charcoal transition-colors">
                  {item.name}
                </Link>
              )}
            </motion.li>
          ))}
        </motion.ol>
      </nav>
    </>
  )
}
