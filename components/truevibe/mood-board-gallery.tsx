"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Heart, Trash2, Plus, Share2 } from "lucide-react"
import { useState } from "react"

interface SavedPalette {
  id: string
  name: string
  colors: string[]
  createdAt: Date
  likes: number
  isLiked: boolean
}

const initialPalettes: SavedPalette[] = [
  {
    id: "1",
    name: "Deep Winter Elegance",
    colors: ["#1E3A8A", "#991B1B", "#581C87"],
    createdAt: new Date(),
    likes: 42,
    isLiked: true,
  },
  {
    id: "2",
    name: "Evening Gala",
    colors: ["#1C1917", "#0F766E", "#14532D"],
    createdAt: new Date(Date.now() - 86400000),
    likes: 28,
    isLiked: false,
  },
]

export function MoodBoardGallery() {
  const [palettes, setPalettes] = useState<SavedPalette[]>(initialPalettes)
  const [selectedPalette, setSelectedPalette] = useState<SavedPalette | null>(null)

  const toggleLike = (id: string) => {
    setPalettes(
      palettes.map((p) =>
        p.id === id
          ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    )
  }

  const deletePalette = (id: string) => {
    setPalettes(palettes.filter((p) => p.id !== id))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-8 shadow-lg"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-5 h-5 text-gold" />
            <h3 className="font-serif text-2xl text-charcoal">Your Mood Board</h3>
          </div>
          <p className="text-sm text-stone">Save and manage your favorite color palettes</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 bg-charcoal text-cream rounded-lg hover:shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="text-sm font-medium">New Palette</span>
        </motion.button>
      </div>

      {/* Grid of palettes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <AnimatePresence mode="popLayout">
          {palettes.map((palette, idx) => (
            <motion.div
              key={palette.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setSelectedPalette(palette)}
              className="group relative p-4 bg-gradient-to-br from-secondary to-muted rounded-lg border border-border hover:border-gold/50 cursor-pointer transition-all hover:shadow-md"
            >
              {/* Color swatches */}
              <div className="flex gap-2 mb-4">
                {palette.colors.map((color, idx) => (
                  <motion.div
                    key={idx}
                    className="flex-1 h-12 rounded-md shadow-sm border border-gold/20"
                    style={{ backgroundColor: color }}
                    whileHover={{ scale: 1.1, zIndex: 10 }}
                  />
                ))}
              </div>

              {/* Info */}
              <h4 className="font-medium text-charcoal mb-1">{palette.name}</h4>
              <p className="text-xs text-stone mb-3">
                {palette.createdAt.toLocaleDateString()}
              </p>

              {/* Actions */}
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleLike(palette.id)
                  }}
                  className="flex items-center gap-1 text-xs text-stone hover:text-gold transition-colors"
                >
                  <Heart
                    className="w-4 h-4"
                    fill={palette.isLiked ? "currentColor" : "none"}
                  />
                  {palette.likes}
                </motion.button>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    deletePalette(palette.id)
                  }}
                  className="ml-auto p-1 hover:bg-muted rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-stone hover:text-destructive" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Palette detail view */}
      <AnimatePresence>
        {selectedPalette && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="p-6 bg-gradient-to-br from-gold/5 to-secondary border border-gold/30 rounded-xl"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-serif text-lg text-charcoal">{selectedPalette.name}</h4>
                <p className="text-xs text-stone">
                  Created {selectedPalette.createdAt.toLocaleDateString()}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={() => setSelectedPalette(null)}
                className="text-stone hover:text-charcoal transition-colors"
              >
                ✕
              </motion.button>
            </div>

            <div className="flex gap-4 mb-4">
              {selectedPalette.colors.map((color, idx) => (
                <div key={idx} className="flex-1">
                  <div
                    className="w-full h-20 rounded-lg shadow-md border border-gold/20 mb-2"
                    style={{ backgroundColor: color }}
                  />
                  <p className="text-xs font-mono text-center text-stone">{color}</p>
                </div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-charcoal text-cream rounded-lg hover:shadow-lg transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span className="text-sm font-medium">Share Palette</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
