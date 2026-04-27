"use client"

import { motion } from "framer-motion"
import { Sparkles, ChevronDown, Zap } from "lucide-react"
import { useEffect, useState } from "react"

const Particle = ({ delay }: { delay: number }) => (
  <motion.div
    className="absolute w-1 h-1 bg-gold rounded-full"
    animate={{
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
      opacity: [0, 1, 0],
    }}
    transition={{
      duration: 3,
      delay,
      repeat: Infinity,
    }}
  />
)

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToUploader = () => {
    document.getElementById("uploader")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      {/* Advanced gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 gradient-shift opacity-30"
          style={{
            background: "linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(212, 175, 55, 0.05) 100%)",
          }}
        />
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/8 rounded-full blur-3xl float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-charcoal/5 rounded-full blur-3xl" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Particle key={i} delay={i * 0.15} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Premium Badge with glassmorphism */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-5 py-3 mb-8 glassmorphism rounded-full"
        >
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>
            <Sparkles className="w-4 h-4 text-gold" />
          </motion.div>
          <span className="text-sm tracking-wider uppercase text-stone font-medium">AI-Powered Analysis</span>
        </motion.div>

        {/* Main heading with gradient text */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight mb-6"
        >
          <span className="block text-charcoal">Discover Your</span>
          <motion.span 
            className="block italic gradient-text"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            True Colors
          </motion.span>
        </motion.h1>

        {/* Enhanced subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-xl text-stone max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          Personal color analysis meets artificial intelligence. Upload your photo and unlock 
          a curated palette of shades that enhance your natural beauty.
        </motion.p>

        {/* Premium CTA Button with magnetic effect */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          onClick={scrollToUploader}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="group relative inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-cream font-medium tracking-wide rounded-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-charcoal/30 glow"
        >
          <Zap className="relative z-10 w-5 h-5 transition-transform group-hover:scale-110" />
          <span className="relative z-10">Get Your Analysis</span>
          <ChevronDown className="relative z-10 w-5 h-5 transition-transform group-hover:translate-y-1" />
        </motion.button>

        {/* Feature highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-8 mt-16 text-sm text-stone"
        >
          {["Seasonal Color Type", "Personalized Palette", "Style Recommendations"].map((feature, index) => (
            <div key={feature} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span>{feature}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-stone/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-stone/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
