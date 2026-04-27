"use client"

import { motion } from "framer-motion"
import { Eye, Wind, Home, Sparkles } from "lucide-react"
import { useState } from "react"

interface ColorSceneProps {
  colors: string[]
}

const scenes = [
  {
    id: "room",
    label: "Living Room",
    icon: Home,
    bgColor: "from-amber-50 to-orange-50",
    description: "See your colors in an elegant interior setting",
  },
  {
    id: "beach",
    label: "Beach",
    icon: Wind,
    bgColor: "from-blue-50 to-cyan-50",
    description: "How your palette looks in natural daylight",
  },
  {
    id: "gala",
    label: "Evening Gala",
    icon: Sparkles,
    bgColor: "from-purple-900 to-indigo-900",
    description: "Your colors under glamorous lighting",
  },
]

export function InteractiveColorScene({ colors = ["#1E3A8A", "#991B1B", "#581C87"] }: ColorSceneProps) {
  const [selectedScene, setSelectedScene] = useState("room")

  const currentScene = scenes.find((s) => s.id === selectedScene)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl overflow-hidden shadow-lg"
    >
      {/* Scene selection */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <Eye className="w-5 h-5 text-gold" />
          <h3 className="font-serif text-2xl text-charcoal">See Your Palette in Context</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          {scenes.map((scene) => (
            <motion.button
              key={scene.id}
              onClick={() => setSelectedScene(scene.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-3 rounded-lg border-2 transition-all ${
                selectedScene === scene.id
                  ? "border-gold bg-gold/10"
                  : "border-border bg-secondary hover:border-gold/30"
              }`}
            >
              <scene.icon className="w-5 h-5 mx-auto mb-2 text-gold" />
              <p className="text-xs font-medium text-charcoal">{scene.label}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Scene preview */}
      <motion.div
        key={selectedScene}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className={`bg-gradient-to-br ${currentScene?.bgColor} p-12 min-h-96 flex flex-col items-center justify-center relative overflow-hidden`}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 pointer-events-none">
          {selectedScene === "gala" && (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full blur-2xl opacity-20"
                style={{ background: colors[0] }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full blur-2xl opacity-20"
                style={{ background: colors[1] }}
              />
            </>
          )}
        </div>

        {/* Color swatches in scene */}
        <div className="relative z-10 flex flex-col items-center gap-8">
          <p className="text-center text-charcoal/70 max-w-sm">{currentScene?.description}</p>

          <div className="flex gap-6">
            {colors.map((color, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="relative group"
              >
                <motion.div
                  className="w-24 h-24 rounded-xl shadow-xl"
                  style={{ backgroundColor: color }}
                  animate={
                    selectedScene === "gala"
                      ? { boxShadow: `0 0 30px ${color}80` }
                      : {}
                  }
                />
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(135deg, ${color}40 0%, transparent 100%)`,
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Context text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-charcoal/60 italic"
          >
            {selectedScene === "room" && "Perfect for creating a cohesive wardrobe"}
            {selectedScene === "beach" && "Stunning in natural daylight and vibrant surroundings"}
            {selectedScene === "gala" && "Absolutely radiant under evening lighting"}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  )
}
