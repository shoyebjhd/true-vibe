"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Shirt } from "lucide-react"

interface VirtualDrapeProps {
  uploadedImage: string
  drapeColors: { hex: string; name: string }[]
}

export function VirtualDrape({ uploadedImage, drapeColors }: VirtualDrapeProps) {
  const [selectedColor, setSelectedColor] = useState(drapeColors[0])
  const [sliderPosition, setSliderPosition] = useState(0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-card border border-border rounded-lg overflow-hidden shadow-lg"
    >
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <Shirt className="w-5 h-5 text-gold" />
          <h3 className="font-serif text-2xl text-charcoal">Virtual Color Drape</h3>
        </div>
        <p className="text-sm text-stone mt-2">
          See how different colors look against your complexion
        </p>
      </div>

      {/* Preview area */}
      <div className="relative aspect-square md:aspect-video">
        {/* Background fabric color */}
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{ backgroundColor: selectedColor.hex }}
        />

        {/* User photo with mask */}
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-2xl">
            <img
              src={uploadedImage}
              alt="Your photo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Color name overlay */}
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <motion.div
            key={selectedColor.hex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg"
          >
            <div
              className="w-4 h-4 rounded-full border border-white shadow-sm"
              style={{ backgroundColor: selectedColor.hex }}
            />
            <span className="text-sm font-medium text-charcoal">{selectedColor.name}</span>
            <span className="text-xs font-mono text-stone">{selectedColor.hex}</span>
          </motion.div>
        </div>
      </div>

      {/* Color selector */}
      <div className="p-6">
        <p className="text-xs uppercase tracking-widest text-stone mb-4">Select a drape color</p>
        
        {/* Slider track */}
        <div className="relative">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {drapeColors.map((color, index) => (
              <button
                key={color.hex}
                onClick={() => {
                  setSelectedColor(color)
                  setSliderPosition(index)
                }}
                className={`relative flex-shrink-0 w-12 h-12 rounded-lg transition-all duration-200 ${
                  selectedColor.hex === color.hex
                    ? "ring-2 ring-gold ring-offset-2 scale-110"
                    : "hover:scale-105"
                }`}
                style={{ backgroundColor: color.hex }}
              >
                {selectedColor.hex === color.hex && (
                  <motion.div
                    layoutId="drape-indicator"
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Recommendation badge */}
        <div className="mt-6 flex items-center justify-center gap-2 text-sm">
          <span className="text-stone">Best matches marked with</span>
          <div className="px-2 py-0.5 bg-gold/20 text-gold text-xs rounded-full">★ Recommended</div>
        </div>
      </div>
    </motion.div>
  )
}
