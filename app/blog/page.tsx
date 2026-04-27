import type { Metadata } from 'next'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Calendar, User, Tag } from 'lucide-react'
import { SITE_URL, getCanonicalUrl } from '@/lib/seo-utils'
import { blogPostingSchema } from '@/lib/schema-markup'

export const metadata: Metadata = {
  title: 'Blog | TrueVibe AI - Color Analysis Insights',
  description: 'Discover expert guides on personal color analysis, seasonal color types, fashion tips, and beauty insights.',
  canonical: getCanonicalUrl('/blog'),
}

const blogPosts = [
  {
    slug: 'what-is-personal-color-analysis',
    title: 'What is Personal Color Analysis?',
    excerpt: 'Learn how personal color analysis works and why finding your perfect palette matters for your style.',
    author: 'Sarah Chen',
    date: '2024-01-15',
    category: 'Guide',
    readTime: 8,
    image: '/blog/personal-color-analysis.jpg',
  },
  {
    slug: 'seasonal-color-types-explained',
    title: 'Seasonal Color Types Explained: Spring, Summer, Autumn, Winter',
    excerpt: 'Comprehensive guide to understanding the four seasonal color palettes and how to identify yours.',
    author: 'Emma Wilson',
    date: '2024-01-10',
    category: 'Tutorial',
    readTime: 12,
    image: '/blog/seasonal-colors.jpg',
  },
  {
    slug: 'understanding-undertones',
    title: 'Understanding Undertones: Cool, Warm, and Neutral Explained',
    excerpt: 'Master the concept of undertones and learn how they influence your ideal color palette.',
    author: 'James Martinez',
    date: '2024-01-05',
    category: 'Guide',
    readTime: 10,
    image: '/blog/undertones.jpg',
  },
  {
    slug: 'how-to-choose-best-colors',
    title: 'How to Choose the Best Colors for Your Skin Tone',
    excerpt: 'Practical tips for selecting flattering colors based on your unique skin tone characteristics.',
    author: 'Sofia Rodriguez',
    date: '2023-12-28',
    category: 'Tips',
    readTime: 9,
    image: '/blog/best-colors.jpg',
  },
  {
    slug: 'color-psychology-guide',
    title: 'Color Psychology: How Colors Affect Your Mood and Image',
    excerpt: 'Explore the psychological impact of colors and how to use them strategically in your wardrobe.',
    author: 'David Kim',
    date: '2023-12-22',
    category: 'Psychology',
    readTime: 11,
    image: '/blog/color-psychology.jpg',
  },
  {
    slug: 'makeup-colors-for-skin-tone',
    title: 'Best Makeup Colors for Every Skin Tone: A Complete Guide',
    excerpt: 'Discover which makeup shades will enhance your natural features based on your color palette.',
    author: 'Jessica Brown',
    date: '2023-12-15',
    category: 'Beauty',
    readTime: 13,
    image: '/blog/makeup-colors.jpg',
  },
]

export default function BlogPage() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-charcoal mb-4">
            Color & Style Insights
          </h1>
          <p className="text-xl text-stone max-w-2xl mx-auto">
            Expert guides on personal color analysis, seasonal palettes, fashion tips, and makeup recommendations.
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="glassmorphism rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg h-full flex flex-col">
                  {/* Featured Image */}
                  <div className="relative h-48 bg-gradient-to-br from-gold/20 to-charcoal/20 overflow-hidden">
                    <div className="absolute inset-0 bg-charcoal/5 group-hover:bg-charcoal/10 transition-colors" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    {/* Category Badge */}
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="w-4 h-4 text-gold" />
                      <span className="text-xs uppercase tracking-widest text-gold font-medium">
                        {post.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="font-serif text-xl text-charcoal mb-2 group-hover:text-gold transition-colors line-clamp-2">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-sm text-stone mb-4 flex-grow line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-xs text-stone/60 border-t border-border pt-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <time dateTime={post.date}>
                            {new Date(post.date).toLocaleDateString()}
                          </time>
                        </div>
                        <span>{post.readTime} min read</span>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 mt-4 text-gold group-hover:gap-3 transition-all">
                      <span className="text-sm font-medium">Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  )
}
