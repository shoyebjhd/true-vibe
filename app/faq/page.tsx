import type { Metadata } from 'next'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import Script from 'next/script'
import { SITE_URL, getCanonicalUrl } from '@/lib/seo-utils'
import { generateFAQSchema } from '@/lib/schema-markup'

export const metadata: Metadata = {
  title: 'FAQ | TrueVibe AI - Frequently Asked Questions',
  description: 'Find answers to common questions about personal color analysis, how TrueVibe AI works, and color recommendations.',
  canonical: getCanonicalUrl('/faq'),
}

const faqCategories = {
  general: {
    title: 'General Questions',
    questions: [
      {
        id: 'what-is-color-analysis',
        question: 'What is personal color analysis?',
        answer: 'Personal color analysis is a method of determining which colors best suit an individual based on their natural coloring (skin tone, hair color, eye color). Finding your perfect colors can help you look healthier, more vibrant, and more confident.',
      },
      {
        id: 'how-does-truevibe-work',
        question: 'How does TrueVibe AI work?',
        answer: 'TrueVibe AI uses advanced artificial intelligence to analyze a selfie of your face. It evaluates your skin undertone, contrast level, and other features to determine your seasonal color type and generate a personalized color palette.',
      },
      {
        id: 'is-ai-accurate',
        question: 'Is AI color analysis as accurate as professional analysis?',
        answer: 'AI analysis is highly accurate for most people and can capture the key elements of professional analysis. For the best results, ensure good lighting, minimal makeup, and a clear frontal photo.',
      },
    ],
  },
  usage: {
    title: 'How to Use',
    questions: [
      {
        id: 'how-to-upload',
        question: 'How do I upload my photo?',
        answer: 'Simply click the "Get Started" button, drag and drop your photo into the uploader, or click to browse your device. Follow the photo guidelines for best results: natural lighting, no makeup, front-facing.',
      },
      {
        id: 'best-photo-tips',
        question: 'What makes a good photo for analysis?',
        answer: 'Use natural daylight (avoid harsh shadows), minimal or no makeup, clear front-facing image, and neutral background. Avoid sunglasses, hats, or extreme angles.',
      },
      {
        id: 'download-results',
        question: 'Can I download my results?',
        answer: 'Yes! Once your analysis is complete, you can download your color palette as a PDF or image, share it on social media, or save it to your device.',
      },
    ],
  },
  colors: {
    title: 'Color & Palettes',
    questions: [
      {
        id: 'seasonal-types',
        question: 'What are the seasonal color types?',
        answer: 'The four seasonal types are: Spring (warm, clear), Summer (cool, soft), Autumn (warm, muted), and Winter (cool, high-contrast). Each has its own ideal color palette.',
      },
      {
        id: 'undertones-explained',
        question: 'What are undertones?',
        answer: 'Undertones are subtle hues beneath your skin surface. You can have warm (yellow/orange base), cool (pink/blue base), or neutral undertones. This significantly affects which colors suit you.',
      },
      {
        id: 'use-palette',
        question: 'How should I use my color palette?',
        answer: 'Use your palette for shopping clothes, makeup, accessories, and home decor. Keep your palette handy when shopping to ensure purchases complement your natural coloring.',
      },
    ],
  },
  technical: {
    title: 'Technical & Privacy',
    questions: [
      {
        id: 'data-privacy',
        question: 'What happens to my photo?',
        answer: 'Your privacy is important to us. Photos are processed through our secure AI system and are not stored or used for any purpose other than generating your analysis, unless you explicitly choose to share.',
      },
      {
        id: 'device-requirements',
        question: 'What devices work with TrueVibe AI?',
        answer: 'TrueVibe AI works on any modern device with a web browser: desktop computers, tablets, and smartphones. No app download required.',
      },
      {
        id: 'browser-support',
        question: 'Which browsers are supported?',
        answer: 'We support all modern browsers including Chrome, Firefox, Safari, and Edge. Please ensure your browser is up to date for the best experience.',
      },
    ],
  },
}

function FAQAccordion({ question }: { question: any }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border border-border rounded-lg overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between bg-card hover:bg-card/80 transition-colors text-left"
      >
        <span className="font-medium text-charcoal">{question.question}</span>
        <ChevronDown
          className={`w-5 h-5 text-gold transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="px-6 py-4 bg-background border-t border-border text-stone"
        >
          {question.answer}
        </motion.div>
      )}
    </motion.div>
  )
}

export default function FAQPage() {
  // Generate FAQ schema for all questions
  const allQuestions = Object.values(faqCategories).flatMap((cat) =>
    cat.questions.map((q) => ({
      question: q.question,
      answer: q.answer,
    }))
  )
  const faqSchema = generateFAQSchema(allQuestions)

  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="font-serif text-5xl text-charcoal mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-stone">
            Everything you need to know about personal color analysis and TrueVibe AI
          </p>
        </motion.div>

        {/* FAQ Sections */}
        <div className="space-y-12">
          {Object.entries(faqCategories).map(([key, category], sectionIndex) => (
            <motion.section
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h2 className="font-serif text-2xl text-charcoal mb-6 border-b border-border pb-3">
                {category.title}
              </h2>

              <div className="space-y-3">
                {category.questions.map((question, idx) => (
                  <FAQAccordion key={question.id} question={question} />
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 p-8 bg-charcoal text-cream rounded-lg text-center"
        >
          <h3 className="font-serif text-2xl mb-4">Still have questions?</h3>
          <p className="mb-6">
            Can't find the answer you're looking for? Reach out to our support team.
          </p>
          <button className="px-6 py-3 bg-gold text-charcoal rounded font-medium hover:bg-gold/90 transition-colors">
            Contact Support
          </button>
        </motion.div>
      </div>
    </main>
  )
}
