"use client"

import { motion } from "framer-motion"
import { Users, Link2, MessageCircle, Trophy } from "lucide-react"
import { useState } from "react"

interface FriendComparison {
  id: string
  name: string
  season: string
  score: number
  colors: string[]
  avatar: string
}

const friendData: FriendComparison[] = [
  {
    id: "1",
    name: "Sarah",
    season: "Soft Summer",
    score: 92,
    colors: ["#6B9BD1", "#9DCEE0", "#A89DBF"],
    avatar: "👩‍🦰",
  },
  {
    id: "2",
    name: "Emma",
    season: "Warm Spring",
    score: 88,
    colors: ["#E8B4A8", "#F2CC8F", "#D4A373"],
    avatar: "👱‍♀️",
  },
  {
    id: "3",
    name: "Sofia",
    season: "Deep Autumn",
    score: 85,
    colors: ["#8B4513", "#CD853F", "#A0522D"],
    avatar: "👩‍🦱",
  },
]

export function FriendPaletteComparison() {
  const [selectedFriend, setSelectedFriend] = useState<FriendComparison | null>(null)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl p-8 shadow-lg"
    >
      <div className="flex items-center gap-2 mb-8">
        <Users className="w-6 h-6 text-gold" />
        <div>
          <h3 className="font-serif text-2xl text-charcoal">Compare with Friends</h3>
          <p className="text-sm text-stone">See how your palette compares</p>
        </div>
      </div>

      {/* Friend cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {friendData.map((friend) => (
          <motion.div
            key={friend.id}
            onClick={() => setSelectedFriend(friend)}
            whileHover={{ scale: 1.02, y: -4 }}
            className="relative p-4 rounded-lg border-2 border-border hover:border-gold/50 cursor-pointer transition-all hover:shadow-md bg-secondary group"
          >
            {/* Avatar */}
            <div className="text-4xl mb-3 text-center">{friend.avatar}</div>

            {/* Name and season */}
            <h4 className="font-medium text-charcoal text-center mb-1">{friend.name}</h4>
            <p className="text-xs text-stone text-center mb-3">{friend.season}</p>

            {/* Color preview */}
            <div className="flex gap-1 mb-3">
              {friend.colors.map((color, idx) => (
                <motion.div
                  key={idx}
                  className="flex-1 h-6 rounded-sm"
                  style={{ backgroundColor: color }}
                  whileHover={{ scale: 1.15, zIndex: 10 }}
                />
              ))}
            </div>

            {/* Score */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Trophy className="w-3 h-3 text-gold" />
                <span className="text-xs font-medium text-charcoal">{friend.score}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-gold hover:text-gold/80"
              >
                <Link2 className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Comparison detail */}
      {selectedFriend && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-gradient-to-br from-gold/10 to-secondary border border-gold/30 rounded-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-serif text-lg text-charcoal">Comparison: {selectedFriend.name}</h4>
            <button
              onClick={() => setSelectedFriend(null)}
              className="text-stone hover:text-charcoal"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {/* You */}
            <div>
              <p className="text-xs uppercase tracking-widest text-stone mb-3">You</p>
              <div className="space-y-2">
                <div className="w-full h-10 bg-charcoal rounded-lg" />
                <div className="w-full h-10 bg-charcoal/80 rounded-lg" />
                <div className="w-full h-10 bg-charcoal/60 rounded-lg" />
              </div>
            </div>

            {/* vs */}
            <div className="flex items-center justify-center">
              <p className="text-xs font-medium text-gold">VS</p>
            </div>

            {/* Friend */}
            <div>
              <p className="text-xs uppercase tracking-widest text-stone mb-3">{selectedFriend.name}</p>
              <div className="space-y-2">
                {selectedFriend.colors.map((color, idx) => (
                  <div
                    key={idx}
                    className="w-full h-10 rounded-lg"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Invite button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2 bg-charcoal text-cream rounded-lg hover:shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Invite Friend to Compare</span>
          </motion.button>
        </motion.div>
      )}

      {/* Invite friends section */}
      <div className="mt-8 p-6 bg-secondary border border-border rounded-lg">
        <p className="text-sm text-charcoal mb-3">
          Invite your friends to see who has the best color match!
        </p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-charcoal text-cream rounded-lg hover:shadow-lg transition-all"
        >
          <Users className="w-4 h-4" />
          <span className="text-sm font-medium">Invite Friends</span>
        </motion.button>
      </div>
    </motion.div>
  )
}
