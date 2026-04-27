"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Zap, Check, X, Gift } from "lucide-react"
import { useState } from "react"

interface Challenge {
  id: string
  title: string
  description: string
  targetColor: string
  difficulty: "easy" | "medium" | "hard"
  reward: number
  completed: boolean
}

const challenges: Challenge[] = [
  {
    id: "1",
    title: "Find the Match",
    description: "Find items in your exact palette color",
    targetColor: "#1E3A8A",
    difficulty: "easy",
    reward: 10,
    completed: false,
  },
  {
    id: "2",
    title: "Harmony Hunt",
    description: "Match complementary colors in 3 items",
    targetColor: "#991B1B",
    difficulty: "medium",
    reward: 25,
    completed: false,
  },
  {
    id: "3",
    title: "Perfect Palette",
    description: "Build an outfit using all 12 colors",
    targetColor: "#581C87",
    difficulty: "hard",
    reward: 50,
    completed: false,
  },
]

export function ColorMatchingChallenge() {
  const [activeChallenges, setActiveChallenges] = useState<Challenge[]>(challenges)
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([])
  const [totalReward, setTotalReward] = useState(0)

  const completeChallenge = (id: string) => {
    const challenge = activeChallenges.find((c) => c.id === id)
    if (challenge && !completedChallenges.includes(id)) {
      setCompletedChallenges([...completedChallenges, id])
      setTotalReward(totalReward + challenge.reward)
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800 border-green-300"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case "hard":
        return "bg-red-100 text-red-800 border-red-300"
      default:
        return "bg-muted text-stone"
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-8 shadow-lg"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Zap className="w-6 h-6 text-gold" />
          <div>
            <h3 className="font-serif text-2xl text-charcoal">Color Challenges</h3>
            <p className="text-sm text-stone">Complete challenges to earn style points</p>
          </div>
        </div>

        {/* Reward display */}
        <motion.div
          className="flex flex-col items-center gap-1"
          animate={{ scale: totalReward > 0 ? [1, 1.05, 1] : 1 }}
        >
          <Gift className="w-5 h-5 text-gold" />
          <p className="text-xs uppercase tracking-widest text-stone">Points</p>
          <motion.p
            className="font-serif text-2xl text-charcoal"
            key={totalReward}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            {totalReward}
          </motion.p>
        </motion.div>
      </div>

      {/* Challenges grid */}
      <div className="space-y-4 mb-8">
        <AnimatePresence mode="popLayout">
          {activeChallenges.map((challenge, idx) => {
            const isCompleted = completedChallenges.includes(challenge.id)

            return (
              <motion.div
                key={challenge.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`relative p-4 rounded-lg border-2 transition-all ${
                  isCompleted
                    ? "bg-gold/10 border-gold/50"
                    : "bg-secondary border-border hover:border-gold/30"
                }`}
              >
                {/* Completed overlay */}
                {isCompleted && (
                  <div className="absolute inset-0 bg-gold/5 rounded-lg flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex flex-col items-center"
                    >
                      <Check className="w-8 h-8 text-gold mb-2" />
                      <p className="text-xs font-medium text-gold">Challenge Complete!</p>
                    </motion.div>
                  </div>
                )}

                <div className={`flex items-start gap-4 ${isCompleted ? "opacity-60" : ""}`}>
                  {/* Color indicator */}
                  <div
                    className="w-12 h-12 rounded-lg shadow-sm flex-shrink-0"
                    style={{ backgroundColor: challenge.targetColor }}
                  />

                  {/* Challenge info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-charcoal">{challenge.title}</h4>
                        <p className="text-xs text-stone">{challenge.description}</p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium border capitalize ${getDifficultyColor(
                          challenge.difficulty
                        )}`}
                      >
                        {challenge.difficulty}
                      </span>
                    </div>

                    {/* Reward and button */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Gift className="w-4 h-4 text-gold" />
                        <span className="font-medium text-charcoal">+{challenge.reward} pts</span>
                      </div>

                      {!isCompleted && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => completeChallenge(challenge.id)}
                          className="px-3 py-1 bg-charcoal text-cream text-xs rounded hover:shadow-lg transition-all"
                        >
                          Complete
                        </motion.button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Progress */}
      <div className="bg-gradient-to-r from-gold/10 to-secondary rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-charcoal">Overall Progress</p>
          <p className="text-xs text-stone">
            {completedChallenges.length} of {activeChallenges.length} completed
          </p>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-gold to-gold/60"
            initial={{ width: 0 }}
            animate={{ width: `${(completedChallenges.length / activeChallenges.length) * 100}%` }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </div>
    </motion.div>
  )
}
