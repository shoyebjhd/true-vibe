"use client"

import { motion } from "framer-motion"
import { Snowflake, Sun, Leaf, Flower2 } from "lucide-react"

interface SeasonalProfileProps {
  season: string
  subtype: string
  description: string
  characteristics: string[]
}

const seasonIcons = {
  Winter: Snowflake,
  Summer: Sun,
  Autumn: Leaf,
  Spring: Flower2,
}

const seasonColors = {
  Winter: "from-slate-800 to-indigo-900",
  Summer: "from-rose-100 to-sky-200",
  Autumn: "from-amber-600 to-orange-800",
  Spring: "from-emerald-300 to-yellow-200",
}

export function SeasonalProfile({ season, subtype, description, characteristics }: SeasonalProfileProps) {
  const baseSeason = season.includes("Winter") ? "Winter" 
    : season.includes("Summer") ? "Summer"
    : season.includes("Autumn") ? "Autumn" 
    : "Spring"
  
  const Icon = seasonIcons[baseSeason as keyof typeof seasonIcons]
  const gradient = seasonColors[baseSeason as keyof typeof seasonColors]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-card border border-border rounded-lg overflow-hidden shadow-lg"
    >
      {/* Gradient header */}
      <div className={`relative h-32 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>
        
        {/* Decorative circles */}
        <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-white/10" />
        <div className="absolute bottom-2 left-6 w-12 h-12 rounded-full bg-white/10" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="text-center mb-6">
          <p className="text-sm uppercase tracking-widest text-gold mb-2">Your Season</p>
          <h3 className="font-serif text-3xl text-charcoal">{season}</h3>
          <p className="text-stone mt-1">{subtype}</p>
        </div>

        <p className="text-stone text-sm leading-relaxed mb-6 text-center">
          {description}
        </p>

        {/* Characteristics */}
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-widest text-stone mb-2">Key Characteristics</p>
          {characteristics.map((char, index) => (
            <motion.div
              key={char}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-sm text-charcoal">{char}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
