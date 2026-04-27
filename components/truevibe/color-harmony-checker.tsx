"use client"

import { motion } from "framer-motion"
import { Check, AlertCircle } from "lucide-react"

interface ColorHarmonyCheckerProps {
  primaryColor: string
  secondaryColor: string
  tertiaryColor: string
}

function calculateHarmony(color1: string, color2: string): number {
  // Simple harmony calculation based on color difference
  // In real implementation, this would use sophisticated color theory
  const r1 = parseInt(color1.slice(1, 3), 16)
  const g1 = parseInt(color1.slice(3, 5), 16)
  const b1 = parseInt(color1.slice(5, 7), 16)

  const r2 = parseInt(color2.slice(1, 3), 16)
  const g2 = parseInt(color2.slice(3, 5), 16)
  const b2 = parseInt(color2.slice(5, 7), 16)

  const distance = Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2)
  return Math.max(0, 100 - (distance / 441) * 50)
}

export function ColorHarmonyChecker({
  primaryColor = "#1E3A8A",
  secondaryColor = "#991B1B",
  tertiaryColor = "#581C87",
}: ColorHarmonyCheckerProps) {
  const harmony1 = calculateHarmony(primaryColor, secondaryColor)
  const harmony2 = calculateHarmony(primaryColor, tertiaryColor)
  const harmony3 = calculateHarmony(secondaryColor, tertiaryColor)

  const pairings = [
    {
      name: "Primary + Secondary",
      color1: primaryColor,
      color2: secondaryColor,
      harmony: harmony1,
    },
    {
      name: "Primary + Tertiary",
      color1: primaryColor,
      color2: tertiaryColor,
      harmony: harmony2,
    },
    {
      name: "Secondary + Tertiary",
      color1: secondaryColor,
      color2: tertiaryColor,
      harmony: harmony3,
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-6 shadow-lg"
    >
      <div className="flex items-center gap-2 mb-6">
        <Check className="w-5 h-5 text-gold" />
        <h3 className="font-serif text-xl text-charcoal">Color Harmony</h3>
      </div>

      <div className="space-y-4">
        {pairings.map((pairing, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center gap-4"
          >
            {/* Color swatches */}
            <div className="flex gap-2">
              <div
                className="w-8 h-8 rounded-lg shadow-sm border border-gold/20"
                style={{ backgroundColor: pairing.color1 }}
              />
              <div className="flex items-center justify-center text-stone/30">+</div>
              <div
                className="w-8 h-8 rounded-lg shadow-sm border border-gold/20"
                style={{ backgroundColor: pairing.color2 }}
              />
            </div>

            {/* Name and harmony score */}
            <div className="flex-1">
              <p className="text-sm font-medium text-charcoal">{pairing.name}</p>
              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mt-1">
                <motion.div
                  className="h-full bg-gradient-to-r from-gold to-gold/60"
                  initial={{ width: 0 }}
                  animate={{ width: `${pairing.harmony}%` }}
                  transition={{ delay: idx * 0.1 + 0.3, duration: 0.6 }}
                />
              </div>
            </div>

            {/* Score */}
            <div className="text-right">
              <p className="text-xs font-medium text-charcoal">{Math.round(pairing.harmony)}%</p>
              <p className="text-[10px] text-stone">Harmony</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 pt-6 border-t border-border flex gap-3"
      >
        <AlertCircle className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
        <p className="text-xs text-stone leading-relaxed">
          These color combinations work beautifully together. Wear them in balance for maximum impact.
        </p>
      </motion.div>
    </motion.div>
  )
}
