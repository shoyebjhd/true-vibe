'use client'

import { motion } from 'framer-motion'
import { Star, TrendingUp, Award } from 'lucide-react'

interface TestimonialProps {
  author: string
  role: string
  content: string
  rating: number
  image?: string
}

interface TestimonialsProps {
  testimonials: TestimonialProps[]
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl text-charcoal mb-4">
            Loved by Thousands
          </h2>
          <p className="text-stone max-w-2xl mx-auto">
            Join thousands of people who have discovered their perfect color palette with TrueVibe AI.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glassmorphism rounded-lg p-6 flex flex-col"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating ? 'fill-gold text-gold' : 'text-stone/20'
                    }`}
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-stone mb-6 flex-grow italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <p className="font-medium text-charcoal">{testimonial.author}</p>
                <p className="text-sm text-stone/60">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-border"
        >
          <div className="text-center">
            <Award className="w-8 h-8 text-gold mx-auto mb-3" />
            <p className="text-3xl font-bold text-charcoal mb-1">4.8/5</p>
            <p className="text-stone">Average Rating</p>
          </div>
          <div className="text-center">
            <TrendingUp className="w-8 h-8 text-gold mx-auto mb-3" />
            <p className="text-3xl font-bold text-charcoal mb-1">50K+</p>
            <p className="text-stone">Users Analyzed</p>
          </div>
          <div className="text-center">
            <Star className="w-8 h-8 text-gold mx-auto mb-3" />
            <p className="text-3xl font-bold text-charcoal mb-1">98%</p>
            <p className="text-stone">Satisfaction Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
