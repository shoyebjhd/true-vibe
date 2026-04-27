"use client"

import { motion, PanInfo } from "framer-motion"
import { ChevronUp, ChevronDown } from "lucide-react"
import { useState, useRef, useEffect } from "react"

interface MobileBottomSheetProps {
  title: string
  children: React.ReactNode
  isOpen: boolean
  onClose: () => void
}

export function MobileBottomSheet({ title, children, isOpen, onClose }: MobileBottomSheetProps) {
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleDragEnd = (event: any, info: PanInfo) => {
    const swipeThreshold = 50
    const velocity = info.velocity.y

    // Close if swiped down or velocity is high
    if (info.offset.y > swipeThreshold || velocity > 500) {
      onClose()
    }
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }

    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      {/* Bottom Sheet */}
      <motion.div
        ref={containerRef}
        initial={{ y: "100%" }}
        animate={{ y: isOpen ? 0 : "100%" }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        drag="y"
        dragConstraints={{ top: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        onDragStart={() => setIsDragging(true)}
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card rounded-t-2xl border-t border-border shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Handle bar */}
        <div className="sticky top-0 flex justify-center py-3 cursor-grab active:cursor-grabbing">
          <div className="w-12 h-1 bg-muted rounded-full" />
        </div>

        {/* Content */}
        <div className="px-4 pb-8">
          {/* Title */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-xl text-charcoal">{title}</h3>
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={onClose}
              className="p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <ChevronDown className="w-5 h-5 text-stone" />
            </motion.button>
          </div>

          {/* Body */}
          {children}
        </div>
      </motion.div>
    </>
  )
}
