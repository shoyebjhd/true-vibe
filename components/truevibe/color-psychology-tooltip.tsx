"use client"

import { motion, AnimatePresence } from "framer-motion"
import { HelpCircle } from "lucide-react"
import { useState } from "react"

interface ColorPsychology {
  [key: string]: {
    meaning: string
    psychology: string
    bestFor: string
  }
}

const colorPsychology: ColorPsychology = {
  red: {
    meaning: "Power & Passion",
    psychology: "Evokes confidence, energy, and boldness. Creates a strong first impression.",
    bestFor: "Important meetings, evening wear, making a statement",
  },
  blue: {
    meaning: "Trust & Serenity",
    psychology: "Calming and professional. Enhances communication and trust.",
    bestFor: "Professional settings, creative work, casual sophistication",
  },
  purple: {
    meaning: "Creativity & Luxury",
    psychology: "Associated with imagination, wisdom, and spiritual awareness.",
    bestFor: "Creative pursuits, elegant evening events, luxury aesthetics",
  },
  green: {
    meaning: "Balance & Growth",
    psychology: "Promotes harmony, renewal, and natural beauty.",
    bestFor: "Professional environments, casual wear, emphasizing health",
  },
  gold: {
    meaning: "Elegance & Luxury",
    psychology: "Exudes warmth, prestige, and timeless sophistication.",
    bestFor: "Special occasions, accessories, statement pieces",
  },
}

interface ColorPsychologyTooltipProps {
  colorName: string
  colorHex?: string
  showTrigger?: boolean
}

export function ColorPsychologyTooltip({
  colorName,
  colorHex = "#000000",
  showTrigger = true,
}: ColorPsychologyTooltipProps) {
  const [isOpen, setIsOpen] = useState(false)

  const info = colorPsychology[colorName.toLowerCase()] || {
    meaning: "Color Psychology",
    psychology: "Every color carries meaning and emotion.",
    bestFor: "Various occasions",
  }

  if (!showTrigger) return null

  return (
    <div className="relative inline-block">
      <motion.button
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1 text-stone hover:text-gold transition-colors"
      >
        <HelpCircle className="w-4 h-4" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-64 bg-charcoal text-cream rounded-lg p-4 shadow-xl z-50"
          >
            {/* Arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-charcoal" />

            <div className="space-y-3">
              {/* Color swatch */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg shadow-md border border-gold/20"
                  style={{ backgroundColor: colorHex }}
                />
                <div>
                  <p className="font-medium text-gold">{info.meaning}</p>
                </div>
              </div>

              {/* Psychology */}
              <div>
                <p className="text-xs text-cream/70 leading-relaxed">{info.psychology}</p>
              </div>

              {/* Best for */}
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold/70 mb-1">Best for</p>
                <p className="text-xs text-cream/80">{info.bestFor}</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="mt-3 w-full text-xs opacity-60 hover:opacity-100 transition-opacity text-center"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
