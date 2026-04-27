"use client"

import { motion } from "framer-motion"
import { Share2, Sparkles, TrendingUp } from "lucide-react"
import { useState } from "react"

interface Celebrity {
  id: string
  name: string
  season: string
  match: number
  image: string
}

const celebrities: Celebrity[] = [
  {
    id: "1",
    name: "Zendaya",
    season: "Deep Winter",
    match: 96,
    image: "🎬",
  },
  {
    id: "2",
    name: "Amal Clooney",
    season: "Deep Winter",
    match: 94,
    image: "✨",
  },
  {
    id: "3",
    name: "Meghan Markle",
    season: "Deep Winter",
    match: 92,
    image: "👑",
  },
]

export function CelebrityLookalike() {
  const [expandedCelebrityId, setExpandedCelebrityId] = useState<string | null>(null)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-charcoal to-charcoal/80 text-cream rounded-xl p-8 shadow-lg border border-gold/20"
    >
      <div className="flex items-center gap-3 mb-8">
        <Sparkles className="w-6 h-6 text-gold" />
        <div>
          <h3 className="font-serif text-2xl">Your Celebrity Match</h3>
          <p className="text-sm text-cream/70">You share a color palette with</p>
        </div>
      </div>

      {/* Celebrity cards */}
      <div className="space-y-3 mb-8">
        {celebrities.map((celebrity, idx) => (
          <motion.div
            key={celebrity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => setExpandedCelebrityId(expandedCelebrityId === celebrity.id ? null : celebrity.id)}
            className="p-4 rounded-lg bg-gold/10 border-2 border-gold/30 hover:border-gold/60 cursor-pointer transition-all hover:shadow-lg hover:shadow-gold/20"
          >
            <div className="flex items-center gap-4">
              <div className="text-5xl">{celebrity.image}</div>

              <div className="flex-1">
                <h4 className="font-medium text-cream text-lg">{celebrity.name}</h4>
                <p className="text-sm text-cream/70 mb-2">{celebrity.season}</p>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-gold" />
                  <span className="font-serif text-xl text-gold">{celebrity.match}%</span>
                </div>
                <p className="text-xs text-cream/60">Match</p>
              </div>
            </div>

            {/* Expanded details */}
            {expandedCelebrityId === celebrity.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="mt-4 pt-4 border-t border-gold/20"
              >
                <p className="text-sm text-cream/80 mb-4">
                  {celebrity.name} has the same deep, cool color undertones as you. Both of you look stunning in jewel tones and bold, striking colors.
                </p>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gold text-charcoal rounded-lg hover:shadow-lg transition-all font-medium"
                >
                  <Share2 className="w-4 h-4" />
                  Share This Match
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        className="p-4 rounded-lg bg-gold/10 border border-gold/30 text-center"
        animate={{ scale: [1, 1.01, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-sm text-cream/90">
          You&apos;re in prestigious company! Share your celebrity match with your friends.
        </p>
      </motion.div>
    </motion.div>
  )
}
