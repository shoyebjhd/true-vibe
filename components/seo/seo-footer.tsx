'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Home, BookOpen, HelpCircle, Mail } from 'lucide-react'

export function SEOFooter() {
  const footerSections = [
    {
      title: 'Product',
      links: [
        { label: 'Home', href: '/' },
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Get Started', href: '#uploader' },
      ],
    },
    {
      title: 'Learn',
      links: [
        { label: 'Blog', href: '/blog' },
        { label: 'FAQ', href: '/faq' },
        { label: 'Color Guide', href: '/guide/seasonal-colors' },
        { label: 'Undertone Test', href: '/guide/undertone-test' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Contact', href: '/contact' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Color Psychology', href: '/blog/color-psychology-guide' },
        { label: 'Makeup Guide', href: '/blog/makeup-colors-for-skin-tone' },
        { label: 'Fashion Tips', href: '/blog/fashion-tips-by-season' },
        { label: 'Seasonal Colors', href: '/blog/seasonal-color-types-explained' },
      ],
    },
  ]

  return (
    <footer className="bg-charcoal text-cream">
      {/* Main Footer */}
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          {/* Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {footerSections.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <h3 className="font-serif text-lg text-gold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-cream/70 hover:text-gold transition-colors inline-flex items-center gap-1 group"
                      >
                        {link.label}
                        <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Newsletter Signup - SEO benefit */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="border-t border-cream/10 pt-12 mb-12"
          >
            <div className="max-w-md">
              <h3 className="font-serif text-lg text-gold mb-3">Stay Updated</h3>
              <p className="text-cream/70 mb-4">
                Get weekly color tips and beauty insights delivered to your inbox.
              </p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded bg-cream/10 text-cream placeholder:text-cream/40 border border-cream/20 focus:border-gold outline-none transition-colors"
                  aria-label="Email for newsletter"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gold text-charcoal rounded font-medium hover:bg-gold/90 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="border-t border-cream/10" />

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-sm text-cream/60"
            >
              © 2024 TrueVibe AI. All rights reserved. | Discover your perfect color palette with AI.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="flex gap-4"
            >
              <a href="https://twitter.com/truevibe" rel="noopener noreferrer" target="_blank" className="text-cream/60 hover:text-gold transition-colors">
                Twitter
              </a>
              <a href="https://instagram.com/truevibe" rel="noopener noreferrer" target="_blank" className="text-cream/60 hover:text-gold transition-colors">
                Instagram
              </a>
              <a href="https://pinterest.com/truevibe" rel="noopener noreferrer" target="_blank" className="text-cream/60 hover:text-gold transition-colors">
                Pinterest
              </a>
              <a href="https://youtube.com/@truevibe" rel="noopener noreferrer" target="_blank" className="text-cream/60 hover:text-gold transition-colors">
                YouTube
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Schema Markup for Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'TrueVibe AI',
            url: 'https://truevibe.ai',
            sameAs: [
              'https://twitter.com/truevibe',
              'https://instagram.com/truevibe',
              'https://pinterest.com/truevibe',
              'https://youtube.com/@truevibe',
            ],
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'Customer Support',
              email: 'support@truevibe.ai',
            },
          }),
        }}
      />
    </footer>
  )
}
