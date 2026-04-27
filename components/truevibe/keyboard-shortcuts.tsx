"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Keyboard, Eye } from "lucide-react"
import { useState, useEffect } from "react"

interface Shortcut {
  keys: string[]
  description: string
  action: () => void
}

export function KeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false)
  const [shortcuts] = useState<Shortcut[]>([
    {
      keys: ["?"],
      description: "Open this help menu",
      action: () => setIsOpen(!isOpen),
    },
    {
      keys: ["Ctrl", "↑"],
      description: "Scroll to top",
      action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
    {
      keys: ["Ctrl", "↓"],
      description: "Scroll to bottom",
      action: () => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }),
    },
    {
      keys: ["R"],
      description: "Reset analysis",
      action: () => window.location.reload(),
    },
    {
      keys: ["S"],
      description: "Share results",
      action: () => alert("Opening share menu..."),
    },
    {
      keys: ["P"],
      description: "Toggle dark mode",
      action: () => {
        const html = document.documentElement
        html.classList.toggle("dark")
        localStorage.setItem("theme", html.classList.contains("dark") ? "dark" : "light")
      },
    },
  ])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "?") {
        e.preventDefault()
        setIsOpen(!isOpen)
      } else if (e.key === "r" || e.key === "R") {
        shortcuts[3].action()
      } else if (e.key === "s" || e.key === "S") {
        shortcuts[4].action()
      } else if (e.key === "p" || e.key === "P") {
        shortcuts[5].action()
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [isOpen, shortcuts])

  return (
    <>
      {/* Help button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-8 z-40 w-12 h-12 rounded-full bg-charcoal text-cream shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow"
        title="Press ? for keyboard shortcuts"
      >
        <Keyboard className="w-5 h-5" />
      </motion.button>

      {/* Shortcuts modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card rounded-2xl max-w-2xl w-full p-8 shadow-2xl max-h-96 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 mb-6">
                <Keyboard className="w-6 h-6 text-gold" />
                <h2 className="font-serif text-2xl text-charcoal">Keyboard Shortcuts</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {shortcuts.map((shortcut, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="flex gap-1 flex-wrap">
                      {shortcut.keys.map((key, keyIdx) => (
                        <kbd
                          key={keyIdx}
                          className="px-2 py-1 rounded bg-muted border border-border text-charcoal text-xs font-mono"
                        >
                          {key}
                        </kbd>
                      ))}
                    </div>
                    <p className="text-sm text-stone">{shortcut.description}</p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-stone mt-6 text-center">
                Press any key or click outside to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
