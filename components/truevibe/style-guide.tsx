"use client"

import { motion } from "framer-motion"
import { Glasses, Palette, Sparkles } from "lucide-react"

interface StyleRecommendation {
  category: string
  items: {
    name: string
    description: string
    colors?: string[]
  }[]
}

interface StyleGuideProps {
  recommendations: StyleRecommendation[]
}

export function StyleGuide({ recommendations }: StyleGuideProps) {
  const icons: Record<string, React.ElementType> = {
    "Eyewear": Glasses,
    "Makeup": Palette,
    "Jewelry": Sparkles,
  }

  return (
    <div className="space-y-4">
      {recommendations.map((rec, index) => {
        const Icon = icons[rec.category] || Sparkles
        
        return (
          <motion.div
            key={rec.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="bg-card border border-border rounded-lg overflow-hidden shadow-lg"
          >
            {/* Header */}
            <div className="flex items-center gap-3 p-4 border-b border-border">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <Icon className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h4 className="font-serif text-lg text-charcoal">{rec.category}</h4>
                <p className="text-xs text-stone">Tailored for your profile</p>
              </div>
            </div>

            {/* Items */}
            <div className="divide-y divide-border">
              {rec.items.map((item, itemIndex) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + itemIndex * 0.1 }}
                  className="p-4 hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-charcoal text-sm">{item.name}</p>
                      <p className="text-xs text-stone mt-1">{item.description}</p>
                    </div>
                    {item.colors && (
                      <div className="flex gap-1 flex-shrink-0">
                        {item.colors.map((color) => (
                          <div
                            key={color}
                            className="w-5 h-5 rounded-full border border-border shadow-sm"
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
