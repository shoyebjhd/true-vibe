'use client'

import { motion } from 'framer-motion'
import { Volume2, VolumeX, Zap } from 'lucide-react'
import { useMotionPreference } from '@/context/motion-context'
import { useState } from 'react'

export function MotionSettingsPanel() {
  const { motionPreference, setPreference } = useMotionPreference()
  const [isOpen, setIsOpen] = useState(false)

  const options: Array<'full' | 'reduced' | 'system'> = ['system', 'full', 'reduced']

  const labels = {
    system: 'System Preference',
    full: 'Full Motion',
    reduced: 'Reduced Motion',
  }

  const descriptions = {
    system: 'Follow your device settings',
    full: 'Enable all animations',
    reduced: 'Disable animations for accessibility',
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-6 right-6 z-50"
    >
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 rounded-full
          bg-gold text-charcoal shadow-lg hover:shadow-xl
          transition-shadow duration-300"
        aria-label="Motion settings"
        aria-expanded={isOpen}
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <Zap className="w-6 h-6" />
        </motion.div>
      </motion.button>

      {/* Settings Panel */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-20 right-0 w-64 bg-card rounded-2xl
            border border-border shadow-2xl p-4 space-y-3"
        >
          <div className="space-y-1 mb-4">
            <h3 className="font-semibold text-charcoal dark:text-cream">
              Motion Preferences
            </h3>
            <p className="text-xs text-stone">
              Customize animation settings for your comfort
            </p>
          </div>

          {options.map((option) => (
            <motion.button
              key={option}
              onClick={() => {
                setPreference(option)
                setTimeout(() => setIsOpen(false), 300)
              }}
              whileHover={{ x: 4 }}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors
                ${motionPreference === option
                  ? 'bg-gold/20 border-2 border-gold'
                  : 'border-2 border-transparent hover:bg-muted/50'
                }`}
            >
              <div className="flex items-center gap-3">
                {option === 'reduced' ? (
                  <VolumeX className="w-4 h-4 text-gold" />
                ) : (
                  <Volume2 className="w-4 h-4 text-gold" />
                )}
                <div className="flex-1">
                  <div className="font-medium text-sm text-charcoal dark:text-cream">
                    {labels[option]}
                  </div>
                  <div className="text-xs text-stone">
                    {descriptions[option]}
                  </div>
                </div>
              </div>
            </motion.button>
          ))}

          <div className="pt-3 border-t border-border/30 text-xs text-stone">
            <p>
              <strong>Tip:</strong> Reduced motion respects your system accessibility settings.
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
