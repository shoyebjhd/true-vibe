'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

interface CardSectionProps {
  title: string
  description?: string
  children: ReactNode
  icon?: ReactNode
  highlight?: boolean
  delay?: number
  className?: string
  hoverable?: boolean
}

export function CardSection({
  title,
  description,
  children,
  icon,
  highlight = false,
  delay = 0,
  className = '',
  hoverable = true,
}: CardSectionProps) {
  const { shouldReduceMotion } = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: shouldReduceMotion ? 0 : delay, duration: 0.6 }}
      className={`
        relative overflow-hidden rounded-xl p-6 md:p-8
        ${highlight 
          ? 'bg-gradient-to-br from-gold/10 to-gold/5 border-2 border-gold/30' 
          : 'glassmorphism border border-border/40'
        }
        ${hoverable ? 'hover:border-gold/60 transition-all duration-300' : ''}
        ${className}
      `}
    >
      {/* Animated background gradient */}
      {highlight && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-gold/0 via-gold/5 to-gold/0"
          animate={shouldReduceMotion ? {} : { opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{ pointerEvents: 'none' }}
        />
      )}

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          {icon && (
            <motion.div
              initial={shouldReduceMotion ? {} : { scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: delay + 0.2, duration: 0.5 }}
              className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center text-gold"
            >
              {icon}
            </motion.div>
          )}
          <div className="flex-1">
            <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal dark:text-cream">
              {title}
            </h3>
            {description && (
              <p className="text-sm text-stone mt-1 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Main content */}
        <div className="mt-6">
          {children}
        </div>
      </div>

      {/* Subtle border glow effect */}
      <div className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(212, 175, 55, 0.1), transparent 60%)',
        }}
      />
    </motion.div>
  )
}
