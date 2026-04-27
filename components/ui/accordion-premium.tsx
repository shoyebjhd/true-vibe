'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

interface AccordionItem {
  id: string
  title: string
  description?: string
  content: React.ReactNode
}

interface PremiumAccordionProps {
  items: AccordionItem[]
  defaultOpen?: string
  allowMultiple?: boolean
}

export function PremiumAccordion({
  items,
  defaultOpen,
  allowMultiple = false,
}: PremiumAccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(defaultOpen ? [defaultOpen] : [])
  const { shouldReduceMotion } = useReducedMotion()

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setOpenItems(prev =>
        prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
      )
    } else {
      setOpenItems(prev => (prev.includes(id) ? [] : [id]))
    }
  }

  const isOpen = (id: string) => openItems.includes(id)

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: shouldReduceMotion ? 0 : index * 0.05, duration: 0.4 }}
          className="overflow-hidden rounded-lg border border-border/40 hover:border-gold/40 transition-colors"
        >
          {/* Accordion Header */}
          <button
            onClick={() => toggleItem(item.id)}
            className="w-full px-5 py-4 md:px-6 md:py-5 flex items-center justify-between gap-4
              hover:bg-gold/5 transition-colors duration-200 text-left"
          >
            <div className="flex-1 min-w-0">
              <h4 className="font-serif text-lg font-semibold text-charcoal dark:text-cream">
                {item.title}
              </h4>
              {item.description && (
                <p className="text-sm text-stone mt-1 line-clamp-1">
                  {item.description}
                </p>
              )}
            </div>

            {/* Animated Chevron */}
            <motion.div
              animate={{ rotate: isOpen(item.id) ? 180 : 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
                ease: 'easeInOut',
              }}
              className="flex-shrink-0"
            >
              <ChevronDown className="w-5 h-5 text-gold" />
            </motion.div>
          </button>

          {/* Accordion Content */}
          <AnimatePresence mode="wait">
            {isOpen(item.id) && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={shouldReduceMotion ? { opacity: 1, height: 0 } : { opacity: 0, height: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.4,
                  ease: 'easeInOut',
                }}
                className="overflow-hidden"
              >
                <div className="px-5 py-4 md:px-6 md:py-5 bg-gradient-to-b from-gold/5 to-transparent
                  border-t border-gold/20">
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: shouldReduceMotion ? 0 : 0.1, duration: 0.3 }}
                  >
                    {item.content}
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  )
}
