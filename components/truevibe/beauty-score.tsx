"use client"

import { motion } from "framer-motion"
import { Trophy, Award, Star, Zap, Target } from "lucide-react"

interface BeautyScoreProps {
  score: number
  confidence: number
}

export function BeautyScore({ score = 87, confidence = 94 }: BeautyScoreProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative bg-gradient-to-br from-cream to-card border border-gold/30 rounded-xl p-8 overflow-hidden glassmorphism"
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-gold/5 rounded-full"
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-sm uppercase tracking-widest text-stone mb-2">Your Beauty Score</p>
            <h3 className="font-serif text-3xl text-charcoal">Color Harmony</h3>
          </div>
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Trophy className="w-8 h-8 text-gold" />
          </motion.div>
        </div>

        {/* Score circles */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Main Score */}
          <div className="flex flex-col items-center">
            <motion.div
              className="relative w-32 h-32 mb-4"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-muted"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray={`${(score / 100) * 339.29} 339.29`}
                  className="text-gold transition-all duration-500"
                  initial={{ strokeDasharray: "0 339.29" }}
                  animate={{ strokeDasharray: `${(score / 100) * 339.29} 339.29` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-center"
                >
                  <p className="font-serif text-4xl text-charcoal">{score}</p>
                  <p className="text-xs text-stone">/100</p>
                </motion.div>
              </div>
            </motion.div>
            <p className="text-xs uppercase tracking-widest text-stone text-center">Overall Match</p>
          </div>

          {/* Confidence */}
          <div className="flex flex-col items-center justify-center">
            <motion.div
              className="w-24 h-24 mb-4 rounded-full border-2 border-gold/30 flex items-center justify-center glassmorphism"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            >
              <div className="text-center">
                <p className="font-serif text-2xl text-gold">{confidence}%</p>
                <p className="text-[10px] text-stone">Confidence</p>
              </div>
            </motion.div>
            <p className="text-xs uppercase tracking-widest text-stone text-center">Analysis Accuracy</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
          {[
            { icon: Star, label: "Richness", value: "High" },
            { icon: Zap, label: "Intensity", value: "Cool" },
            { icon: Target, label: "Depth", value: "Deep" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-5 h-5 mx-auto mb-2 text-gold" />
              <p className="text-xs text-stone uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-sm font-medium text-charcoal">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
