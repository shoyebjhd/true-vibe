"use client"

import { motion } from "framer-motion"
import { Camera, Download, Share2, Eye, Heart } from "lucide-react"
import { useState } from "react"

interface BeforeAfterProps {
  beforeImage: string
  afterColor: string
}

export function BeforeAfterComparison({ beforeImage, afterColor }: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl overflow-hidden shadow-lg"
    >
      <div className="relative w-full aspect-square md:aspect-video overflow-hidden group">
        {/* Before image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${beforeImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* After color overlay */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundColor: afterColor,
            opacity: 0.3,
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
          }}
        />

        {/* Slider handle */}
        <motion.div
          className="absolute top-0 bottom-0 w-1 bg-gold cursor-col-resize"
          style={{ left: `${sliderPosition}%` }}
          onMouseMove={(e) => {
            const rect = e.currentTarget.parentElement?.getBoundingClientRect()
            if (rect) {
              const newPos = ((e.clientX - rect.left) / rect.width) * 100
              setSliderPosition(Math.max(0, Math.min(100, newPos)))
            }
          }}
          whileHover={{ scaleY: 1.1 }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gold rounded-full flex items-center justify-center shadow-lg">
            <Eye className="w-6 h-6 text-charcoal" />
          </div>
        </motion.div>

        {/* Labels */}
        <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <p className="text-xs bg-charcoal/50 text-cream px-3 py-1 rounded-full backdrop-blur-sm">Original</p>
        </div>
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <p className="text-xs bg-charcoal/50 text-cream px-3 py-1 rounded-full backdrop-blur-sm">With Color</p>
        </div>
      </div>
    </motion.div>
  )
}
