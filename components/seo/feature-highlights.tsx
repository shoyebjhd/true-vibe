'use client'

import { motion } from 'framer-motion'
import { Zap, Shield, Gauge, Users } from 'lucide-react'

interface FeatureProps {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
}

const features: FeatureProps[] = [
  {
    icon: Zap,
    title: 'AI-Powered Analysis',
    description: 'Advanced machine learning analyzes your features in seconds to determine your perfect color palette.',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'Your photos are never stored or shared. We process them securely and delete them after analysis.',
  },
  {
    icon: Gauge,
    title: 'Highly Accurate',
    description: 'Our AI model is trained on thousands of color analyses, achieving 95%+ accuracy.',
  },
  {
    icon: Users,
    title: 'Expert Backed',
    description: 'Built on color theory principles used by professional color consultants worldwide.',
  },
]

export function FeatureHighlights() {
  return (
    <section className="py-16 px-6 bg-charcoal/5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl text-charcoal mb-4">
            Why Choose TrueVibe AI?
          </h2>
          <p className="text-stone max-w-2xl mx-auto">
            Experience professional-grade color analysis powered by cutting-edge technology.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 glassmorphism rounded-lg text-center"
              >
                <Icon className="w-8 h-8 text-gold mx-auto mb-4" />
                <h3 className="font-medium text-charcoal mb-2">{feature.title}</h3>
                <p className="text-sm text-stone">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
