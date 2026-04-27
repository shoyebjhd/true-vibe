"use client"

import { motion } from "framer-motion"
import { Crown, Zap, Trophy, Target, Heart, Sparkles } from "lucide-react"

interface Achievement {
  id: string
  name: string
  description: string
  icon: any
  unlocked: boolean
  progress?: number
}

const achievements: Achievement[] = [
  {
    id: "first-analysis",
    name: "Color Discoverer",
    description: "Complete your first analysis",
    icon: Sparkles,
    unlocked: true,
  },
  {
    id: "drape-master",
    name: "Drape Master",
    description: "Try 5+ different color drapes",
    icon: Target,
    unlocked: true,
    progress: 3,
  },
  {
    id: "palette-pro",
    name: "Palette Pro",
    description: "Save 10+ colors to favorites",
    icon: Trophy,
    unlocked: false,
    progress: 7,
  },
  {
    id: "style-guru",
    name: "Style Guru",
    description: "Save 5 complete outfits",
    icon: Crown,
    unlocked: false,
    progress: 2,
  },
  {
    id: "sharing-star",
    name: "Sharing Star",
    description: "Share your results 3 times",
    icon: Heart,
    unlocked: true,
  },
  {
    id: "expert-analyzer",
    name: "Expert Analyzer",
    description: "Complete 10 analyses",
    icon: Zap,
    unlocked: false,
    progress: 1,
  },
]

export function AchievementBadges() {
  const unlockedCount = achievements.filter((a) => a.unlocked).length

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-8 shadow-lg"
    >
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Trophy className="w-6 h-6 text-gold" />
          <h3 className="font-serif text-2xl text-charcoal">Achievements</h3>
        </div>
        <p className="text-sm text-stone">
          {unlockedCount} of {achievements.length} unlocked
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-muted rounded-full mb-8 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-gold to-gold/60"
          initial={{ width: 0 }}
          animate={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>

      {/* Achievement grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`relative p-4 rounded-lg text-center transition-all ${
              achievement.unlocked
                ? "bg-gradient-to-b from-gold/10 to-gold/5 border border-gold/30"
                : "bg-muted/30 border border-border opacity-60"
            }`}
          >
            {achievement.unlocked && (
              <motion.div
                className="absolute -top-2 -right-2 w-5 h-5 bg-gold rounded-full flex items-center justify-center"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
              >
                <Sparkles className="w-3 h-3 text-charcoal" />
              </motion.div>
            )}

            <achievement.icon className={`w-6 h-6 mx-auto mb-2 ${
              achievement.unlocked ? "text-gold" : "text-stone/30"
            }`} />
            <p className="text-xs font-medium text-charcoal mb-1">{achievement.name}</p>
            <p className="text-[10px] text-stone line-clamp-2">{achievement.description}</p>

            {achievement.progress !== undefined && !achievement.unlocked && (
              <div className="mt-2 w-full h-1 bg-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gold"
                  style={{ width: `${(achievement.progress / 10) * 100}%` }}
                />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
