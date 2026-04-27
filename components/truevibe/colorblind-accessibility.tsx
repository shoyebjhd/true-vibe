"use client"

import { motion } from "framer-motion"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

export function ColorblindAccessibility() {
  const [colorblindMode, setColorblindMode] = useState(false)
  const [mode, setMode] = useState<"normal" | "protanopia" | "deuteranopia" | "tritanopia">("normal")

  const handleModeChange = (newMode: "protanopia" | "deuteranopia" | "tritanopia") => {
    setMode(newMode)
    setColorblindMode(true)

    // Apply color filter
    const html = document.documentElement
    html.style.filter =
      newMode === "protanopia"
        ? "url(#protanopia-filter)"
        : newMode === "deuteranopia"
          ? "url(#deuteranopia-filter)"
          : "url(#tritanopia-filter)"

    localStorage.setItem("colorblind-mode", newMode)
  }

  const disableColorblindMode = () => {
    setColorblindMode(false)
    setMode("normal")
    document.documentElement.style.filter = "none"
    localStorage.removeItem("colorblind-mode")
  }

  return (
    <>
      {/* SVG filters for colorblind simulation */}
      <svg className="hidden" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Protanopia (Red-blind) */}
          <filter id="protanopia-filter" colorInterpolationFilters="linearRGB">
            <feColorMatrix
              type="matrix"
              values="0.567 0.433 0.000 0 0
                      0.558 0.442 0.000 0 0
                      0.000 0.242 0.758 0 0
                      0.000 0.000 0.000 1 0"
            />
          </filter>

          {/* Deuteranopia (Green-blind) */}
          <filter id="deuteranopia-filter" colorInterpolationFilters="linearRGB">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0.000 0 0
                      0.700 0.300 0.000 0 0
                      0.000 0.300 0.700 0 0
                      0.000 0.000 0.000 1 0"
            />
          </filter>

          {/* Tritanopia (Blue-yellow-blind) */}
          <filter id="tritanopia-filter" colorInterpolationFilters="linearRGB">
            <feColorMatrix
              type="matrix"
              values="0.950 0.050 0.000 0 0
                      0.000 0.433 0.567 0 0
                      0.000 0.475 0.525 0 0
                      0.000 0.000 0.000 1 0"
            />
          </filter>
        </defs>
      </svg>

      {/* Accessibility toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-40 right-8 z-40 bg-card border border-border rounded-full p-2 shadow-lg"
      >
        <div className="flex flex-col gap-2">
          {!colorblindMode ? (
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => handleModeChange("deuteranopia")}
              title="Enable colorblind mode"
              className="w-10 h-10 rounded-full bg-secondary hover:bg-muted transition-colors flex items-center justify-center"
            >
              <Eye className="w-5 h-5 text-charcoal" />
            </motion.button>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => handleModeChange("protanopia")}
                className={`w-10 h-10 rounded-full transition-colors flex items-center justify-center text-xs font-bold ${
                  mode === "protanopia" ? "bg-gold text-charcoal" : "bg-secondary hover:bg-muted"
                }`}
                title="Red-blind (Protanopia)"
              >
                P
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => handleModeChange("deuteranopia")}
                className={`w-10 h-10 rounded-full transition-colors flex items-center justify-center text-xs font-bold ${
                  mode === "deuteranopia" ? "bg-gold text-charcoal" : "bg-secondary hover:bg-muted"
                }`}
                title="Green-blind (Deuteranopia)"
              >
                D
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => handleModeChange("tritanopia")}
                className={`w-10 h-10 rounded-full transition-colors flex items-center justify-center text-xs font-bold ${
                  mode === "tritanopia" ? "bg-gold text-charcoal" : "bg-secondary hover:bg-muted"
                }`}
                title="Blue-yellow-blind (Tritanopia)"
              >
                T
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={disableColorblindMode}
                className="w-10 h-10 rounded-full bg-destructive text-cream hover:bg-destructive/90 transition-colors flex items-center justify-center"
                title="Disable colorblind mode"
              >
                <EyeOff className="w-5 h-5" />
              </motion.button>
            </>
          )}
        </div>
      </motion.div>
    </>
  )
}
