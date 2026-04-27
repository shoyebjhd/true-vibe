"use client"

import { motion } from "framer-motion"
import { Share2, Download, Copy, Instagram, Twitter, Mail, CheckCircle } from "lucide-react"
import { useState } from "react"

interface SocialShareProps {
  season: string
  score: number
  colors: string[]
}

export function SocialShareSection({ season = "Deep Winter", score = 87, colors = ["#1E3A8A", "#991B1B", "#581C87"] }: SocialShareProps) {
  const [copiedLink, setCopiedLink] = useState(false)
  const [shareType, setShareType] = useState<string | null>(null)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(window.location.href)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2000)
  }

  const shareOptions = [
    { icon: Instagram, label: "Instagram", color: "#E1306C" },
    { icon: Twitter, label: "X", color: "#000000" },
    { icon: Mail, label: "Email", color: "#EA4335" },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-card to-cream border border-gold/30 rounded-xl p-8 glassmorphism"
    >
      <div className="max-w-2xl">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Share2 className="w-5 h-5 text-gold" />
              <p className="text-sm uppercase tracking-widest text-stone">Share Your Results</p>
            </div>
            <h3 className="font-serif text-2xl text-charcoal">Show Your True Colors</h3>
          </div>
        </div>

        {/* Preview card */}
        <motion.div
          className="mb-8 p-6 bg-gradient-to-br from-charcoal to-charcoal/80 rounded-lg text-cream overflow-hidden relative"
          whileHover={{ scale: 1.02 }}
        >
          {/* Animated background */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-gold/10 rounded-full"
            />
          </div>

          <div className="relative z-10">
            <p className="text-sm opacity-80 mb-2">My personal color type is</p>
            <h4 className="font-serif text-3xl mb-4 text-gold">{season}</h4>
            <p className="text-sm opacity-90 mb-4">
              I just discovered my true color palette! My harmony score is {score}/100. 
              Discover yours →
            </p>

            {/* Color swatches */}
            <div className="flex gap-2">
              {colors.map((color, idx) => (
                <motion.div
                  key={idx}
                  className="w-12 h-12 rounded-lg shadow-lg"
                  style={{ backgroundColor: color }}
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Share buttons */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {shareOptions.map((option) => (
            <motion.button
              key={option.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShareType(option.label)}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-secondary border border-border rounded-lg hover:border-gold/50 transition-all"
            >
              <option.icon className="w-5 h-5" style={{ color: option.color }} />
              <span className="text-sm font-medium text-charcoal">{option.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Copy link */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCopy}
          className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-charcoal text-cream rounded-lg hover:shadow-lg transition-all"
        >
          {copiedLink ? (
            <>
              <CheckCircle className="w-5 h-5" />
              <span>Copied to clipboard!</span>
            </>
          ) : (
            <>
              <Copy className="w-5 h-5" />
              <span>Copy Share Link</span>
            </>
          )}
        </motion.button>

        {/* Export options */}
        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-xs uppercase tracking-widest text-stone mb-3">Download Options</p>
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-secondary border border-border rounded-lg hover:border-gold/50 transition-all"
            >
              <Download className="w-4 h-4" />
              <span className="text-sm">PDF</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-secondary border border-border rounded-lg hover:border-gold/50 transition-all"
            >
              <Download className="w-4 h-4" />
              <span className="text-sm">Image</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
