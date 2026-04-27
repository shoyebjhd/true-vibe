"use client"

import { motion } from "framer-motion"
import { Smartphone } from "lucide-react"
import { useEffect, useState } from "react"

interface SwipeHint {
  direction: "left" | "right" | "up" | "down"
  message: string
}

export function SwipeGestureHandler() {
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null)
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null)
  const [showHint, setShowHint] = useState(false)

  const minSwipeDistance = 50

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      setTouchEnd(null)
      setTouchStart({
        x: e.targetTouches[0].clientX,
        y: e.targetTouches[0].clientY,
      })
    }

    const handleTouchMove = (e: TouchEvent) => {
      setTouchEnd({
        x: e.targetTouches[0].clientX,
        y: e.targetTouches[0].clientY,
      })
    }

    const handleTouchEnd = () => {
      if (!touchStart || !touchEnd) return

      const distanceX = touchStart.x - touchEnd.x
      const distanceY = touchStart.y - touchEnd.y
      const isLeftSwipe = distanceX > minSwipeDistance
      const isRightSwipe = distanceX < -minSwipeDistance
      const isUpSwipe = distanceY > minSwipeDistance
      const isDownSwipe = distanceY < -minSwipeDistance

      if (isUpSwipe) {
        window.scrollBy({ top: 100, behavior: "smooth" })
      } else if (isDownSwipe) {
        window.scrollBy({ top: -100, behavior: "smooth" })
      }
    }

    window.addEventListener("touchstart", handleTouchStart)
    window.addEventListener("touchmove", handleTouchMove)
    window.addEventListener("touchend", handleTouchEnd)

    return () => {
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", handleTouchEnd)
    }
  }, [touchStart, touchEnd])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: showHint ? 1 : 0 }}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none md:hidden"
    >
      <div className="flex flex-col items-center gap-2 p-4 bg-charcoal text-cream rounded-lg shadow-lg">
        <Smartphone className="w-5 h-5" />
        <p className="text-sm font-medium text-center">Swipe up/down to navigate</p>
      </div>
    </motion.div>
  )
}

export function MobileOptimizationHint() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="md:hidden fixed bottom-4 left-4 right-4 z-40"
    >
      <div className="p-3 bg-gold/10 border border-gold/30 rounded-lg flex items-center gap-2">
        <Smartphone className="w-4 h-4 text-gold flex-shrink-0" />
        <p className="text-xs text-stone">Try swiping or pinching for interactive features</p>
      </div>
    </motion.div>
  )
}
