'use client'

import { useParallax } from '@/hooks/use-parallax'
import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { ReactNode } from 'react'

interface ParallaxSectionProps {
  children: ReactNode
  speed?: number
  className?: string
  depth?: 'shallow' | 'medium' | 'deep'
}

export function ParallaxSection({
  children,
  speed,
  className = '',
  depth = 'medium',
}: ParallaxSectionProps) {
  const { shouldReduceMotion } = useReducedMotion()

  // Determine speed based on depth if not provided
  const parallaxSpeed = speed || (
    depth === 'shallow' ? 0.3 :
    depth === 'deep' ? 0.7 :
    0.5
  )

  const { ref, offset } = useParallax(shouldReduceMotion ? 0 : parallaxSpeed)

  return (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? {} : { y: offset }}
      className={`parallax-element ${className}`}
    >
      {children}
    </motion.div>
  )
}
