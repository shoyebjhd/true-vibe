import type { Metadata } from 'next'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react'
import { SITE_URL, getCanonicalUrl } from '@/lib/seo-utils'
import { blogPostingSchema } from '@/lib/schema-markup'
import Script from 'next/script'

interface BlogPostParams {
  params: {
    slug: string
  }
}

const blogPosts: Record<string, any> = {
  'what-is-personal-color-analysis': {
    title: 'What is Personal Color Analysis?',
    excerpt: 'Learn how personal color analysis works and why finding your perfect palette matters for your style.',
    author: 'Sarah Chen',
    date: '2024-01-15',
    category: 'Guide',
    readTime: 8,
    image: '/blog/personal-color-analysis.jpg',
    content: `
      Personal color analysis is a method of determining which colors best suit an individual based on their natural coloring, including skin tone, hair color, and eye color.

      <h2>Why Color Analysis Matters</h2>
      <p>When you wear colors that complement your natural coloring, you look healthier, more vibrant, and more youthful. Colors that clash with your undertones can make you look washed out or tired.</p>

      <h2>The Science Behind Color Analysis</h2>
      <p>The concept is based on color theory and how different hues interact with human skin tones. Your undertone - whether warm, cool, or neutral - plays a crucial role in determining which colors will enhance your appearance.</p>

      <h2>Getting Your Color Analysis Done</h2>
      <p>You can get a professional color analysis from a color consultant, or use AI-powered tools like TrueVibe AI to discover your seasonal color palette.</p>
    `,
  },
  'seasonal-color-types-explained': {
    title: 'Seasonal Color Types Explained: Spring, Summer, Autumn, Winter',
    excerpt: 'Comprehensive guide to understanding the four seasonal color palettes and how to identify yours.',
    author: 'Emma Wilson',
    date: '2024-01-10',
    category: 'Tutorial',
    readTime: 12,
    image: '/blog/seasonal-colors.jpg',
    content: `
      The seasonal color analysis system categorizes people into four color types based on their natural coloring: Spring, Summer, Autumn, and Winter.

      <h2>Spring Colors</h2>
      <p>Springs have warm, clear undertones and are characterized by light, bright colors. Best colors include warm pastels, peachy tones, and bright greens.</p>

      <h2>Summer Colors</h2>
      <p>Summers have cool, soft undertones. They look best in muted, cool-toned colors like dusty blues, dusty roses, and cool grays.</p>

      <h2>Autumn Colors</h2>
      <p>Autumns have warm, muted undertones and look best in earthy, warm colors like burnt oranges, warm greens, and golden tones.</p>

      <h2>Winter Colors</h2>
      <p>Winters have cool, high-contrast undertones and look stunning in bold, cool colors like jewel tones, blacks, and bright whites.</p>
    `,
  },
  'understanding-undertones': {
    title: 'Understanding Undertones: Cool, Warm, and Neutral Explained',
    excerpt: 'Master the concept of undertones and learn how they influence your ideal color palette.',
    author: 'James Martinez',
    date: '2024-01-05',
    category: 'Guide',
    readTime: 10,
    image: '/blog/undertones.jpg',
    content: `
      Undertones are subtle hues beneath your skin's surface that significantly influence which colors suit you best.

      <h2>Warm Undertones</h2>
      <p>If you have warm undertones, colors with yellow, orange, or red bases will complement your skin. Gold jewelry typically looks better on warm undertones.</p>

      <h2>Cool Undertones</h2>
      <p>Cool undertones feature pink, red, or blue bases. You'll look best in colors with these cool undertones, and silver jewelry will enhance your appearance.</p>

      <h2>Neutral Undertones</h2>
      <p>Neutral undertones are a balance of warm and cool. You can wear both warm and cool colors effectively, giving you more flexibility.</p>

      <h2>How to Identify Your Undertone</h2>
      <p>Check the veins on your wrist - blue or purple suggests cool undertones, green suggests warm, and a mix suggests neutral.</p>
    `,
  },
}

export async function generateMetadata({ params }: BlogPostParams): Promise<Metadata> {
  const post = blogPosts[params.slug]
  
  if (!post) {
    return {
      title: 'Article Not Found',
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: [post.title, 'color analysis', 'fashion', 'beauty'],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      url: getCanonicalUrl(`/blog/${params.slug}`),
      images: [
        {
          url: post.image,
          alt: post.title,
        },
      ],
    },
    canonical: getCanonicalUrl(`/blog/${params.slug}`),
  }
}

export default function BlogPost({ params }: BlogPostParams) {
  const post = blogPosts[params.slug]

  if (!post) {
    return (
      <main className="min-h-screen pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
          <Link href="/blog" className="text-gold hover:underline">
            Back to Blog
          </Link>
        </div>
      </main>
    )
  }

  const schemaMarkup = blogPostingSchema({
    title: post.title,
    description: post.excerpt,
    image: post.image,
    url: getCanonicalUrl(`/blog/${params.slug}`),
    author: post.author,
    datePublished: post.date,
  })

  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <article className="max-w-3xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/blog" className="inline-flex items-center gap-2 text-gold hover:gap-3 transition-all">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-charcoal mb-4">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-stone border-b border-border pb-6">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </time>
            </div>
            <span>{post.readTime} min read</span>
          </div>
        </motion.div>

        {/* Featured Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12 h-96 bg-gradient-to-br from-gold/20 to-charcoal/20 rounded-lg"
        />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg max-w-none mb-12"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Share Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="border-t border-border pt-8"
        >
          <h3 className="font-serif text-2xl text-charcoal mb-4">Share This Article</h3>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-charcoal text-cream rounded hover:bg-charcoal/90 transition-colors">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </motion.div>
      </article>
    </main>
  )
}
