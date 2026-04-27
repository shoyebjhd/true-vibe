"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface AnalysisStateProps {
  uploadedImage: string
  onComplete: () => void
}

const analysisSteps = [
  "Detecting skin undertone...",
  "Analyzing eye contrast...",
  "Evaluating hair depth...",
  "Determining seasonal palette...",
  "Generating recommendations...",
]

export function AnalysisState({ uploadedImage, onComplete }: AnalysisStateProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [scanPosition, setScanPosition] = useState(0)

  useEffect(() => {
    // Animate scan line
    const scanInterval = setInterval(() => {
      setScanPosition((prev) => (prev >= 100 ? 0 : prev + 2))
    }, 50)

    // Progress through steps
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= analysisSteps.length - 1) {
          clearInterval(stepInterval)
          clearInterval(scanInterval)
          setTimeout(onComplete, 800)
          return prev
        }
        return prev + 1
      })
    }, 1200)

    return () => {
      clearInterval(scanInterval)
      clearInterval(stepInterval)
    }
  }, [onComplete])

  return (
    <section className="py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative bg-card border border-border rounded-lg overflow-hidden shadow-2xl"
        >
          {/* Image with scanning effect */}
          <div className="relative aspect-square md:aspect-video">
            <img
              src={uploadedImage}
              alt="Analyzing"
              className="w-full h-full object-cover"
            />
            
            {/* Scanning overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 to-charcoal/40" />
            
            {/* Scan line */}
            <motion.div
              className="absolute left-0 right-0 h-1 bg-gold"
              style={{ top: `${scanPosition}%` }}
            >
              <div className="absolute inset-0 bg-gold blur-md" />
              <div className="absolute inset-0 bg-gold/50 blur-xl" />
            </motion.div>

            {/* Corner brackets */}
            <div className="absolute inset-4 pointer-events-none">
              <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-gold" />
              <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-gold" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-gold" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-gold" />
            </div>

            {/* Data points animation */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0, 1, 1, 0],
                    scale: [0, 1, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.5,
                    repeat: Infinity,
                    repeatDelay: 1
                  }}
                  className="absolute w-3 h-3 rounded-full border-2 border-gold bg-gold/30"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Analysis progress */}
          <div className="p-8">
            {/* Progress bar */}
            <div className="h-1 bg-secondary rounded-full overflow-hidden mb-6">
              <motion.div
                className="h-full bg-gold"
                initial={{ width: "0%" }}
                animate={{ width: `${((currentStep + 1) / analysisSteps.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {/* Current step */}
            <div className="text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-lg font-medium text-charcoal"
                >
                  {analysisSteps[currentStep]}
                </motion.p>
              </AnimatePresence>
              <p className="text-sm text-stone mt-2">
                Step {currentStep + 1} of {analysisSteps.length}
              </p>
            </div>

            {/* Decorative dots */}
            <div className="flex justify-center gap-2 mt-6">
              {analysisSteps.map((_, index) => (
                <motion.div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    index <= currentStep ? "bg-gold" : "bg-secondary"
                  }`}
                  animate={index === currentStep ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.5, repeat: Infinity }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
