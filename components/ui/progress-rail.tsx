'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

interface Step {
  id: string | number
  title: string
  description?: string
}

interface ProgressRailProps {
  steps: Step[]
  currentStep: number
  onStepClick?: (stepIndex: number) => void
  orientation?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md' | 'lg'
}

export function ProgressRail({
  steps,
  currentStep,
  onStepClick,
  orientation = 'horizontal',
  size = 'md',
}: ProgressRailProps) {
  const { shouldReduceMotion } = useReducedMotion()

  const sizeClasses = {
    sm: { indicator: 'w-8 h-8', text: 'text-xs' },
    md: { indicator: 'w-10 h-10', text: 'text-sm' },
    lg: { indicator: 'w-12 h-12', text: 'text-base' },
  }

  const isHorizontal = orientation === 'horizontal'

  return (
    <div className={`flex ${isHorizontal ? 'flex-row' : 'flex-col'} gap-2 md:gap-4`}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep
        const isCurrent = index === currentStep
        const isUpcoming = index > currentStep

        return (
          <motion.div
            key={step.id}
            className={`flex ${isHorizontal ? 'flex-col' : 'flex-row'} items-center
              ${isHorizontal ? 'flex-1' : 'gap-4'}`}
          >
            {/* Step Indicator */}
            <motion.button
              onClick={() => onStepClick?.(index)}
              disabled={isUpcoming}
              className={`relative flex-shrink-0 rounded-full font-semibold
                transition-all duration-300 flex items-center justify-center
                ${sizeClasses[size].indicator}
                ${isCompleted
                  ? 'bg-gold text-charcoal hover:bg-gold/90'
                  : isCurrent
                  ? 'bg-gradient-to-br from-gold to-gold/80 text-charcoal ring-4 ring-gold/30'
                  : 'bg-muted text-stone hover:bg-muted/80 cursor-default'
                }
                disabled:cursor-not-allowed`}
              whileHover={shouldReduceMotion ? {} : isUpcoming ? {} : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? {} : isUpcoming ? {} : { scale: 0.95 }}
            >
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: shouldReduceMotion ? 0 : index * 0.1, duration: 0.4 }}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" strokeWidth={3} />
                ) : (
                  <span className={sizeClasses[size].text}>{index + 1}</span>
                )}
              </motion.div>

              {/* Pulsing effect for current step */}
              {isCurrent && !shouldReduceMotion && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-gold"
                  animate={{ scale: [1, 1.4], opacity: [1, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </motion.button>

            {/* Step Content */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduceMotion ? 0 : index * 0.1 + 0.1, duration: 0.4 }}
              className={`${isHorizontal ? 'text-center' : 'flex-1'}`}
            >
              <p className="font-semibold text-charcoal dark:text-cream text-sm md:text-base">
                {step.title}
              </p>
              {step.description && (
                <p className="text-xs md:text-sm text-stone mt-0.5">
                  {step.description}
                </p>
              )}
            </motion.div>

            {/* Connecting Line */}
            {!isHorizontal && index < steps.length - 1 && (
              <motion.div
                className="w-0.5 h-8 md:h-12 bg-gradient-to-b from-gold/50 to-muted"
                initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: shouldReduceMotion ? 0 : (index + 1) * 0.15, duration: 0.6 }}
              />
            )}

            {/* Horizontal Connecting Line */}
            {isHorizontal && index < steps.length - 1 && (
              <motion.div
                className={`h-0.5 flex-1 bg-gradient-to-r
                  ${isCompleted ? 'from-gold to-gold' : 'from-muted to-muted'}
                  transition-colors duration-300`}
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: shouldReduceMotion ? 0 : (index + 1) * 0.15, duration: 0.6 }}
                style={{ originX: 0 }}
              />
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
