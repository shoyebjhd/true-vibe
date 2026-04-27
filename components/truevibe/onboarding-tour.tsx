"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronRight, CheckCircle } from "lucide-react"
import { useState } from "react"

interface TourStep {
  id: string
  title: string
  description: string
  icon: any
}

const tourSteps: TourStep[] = [
  {
    id: "welcome",
    title: "Welcome to TrueVibe",
    description: "Discover your personal color palette using AI-powered analysis",
    icon: "✨",
  },
  {
    id: "upload",
    title: "Upload Your Photo",
    description: "Take a selfie in natural light without makeup for best results",
    icon: "📸",
  },
  {
    id: "analyze",
    title: "AI Analysis",
    description: "Our advanced AI detects your skin tone, eye color, and undertones",
    icon: "🤖",
  },
  {
    id: "results",
    title: "Get Your Results",
    description: "Receive personalized color recommendations and style guides",
    icon: "🎨",
  },
  {
    id: "share",
    title: "Share Your Colors",
    description: "Share your palette on social media and compare with friends",
    icon: "📱",
  },
]

interface OnboardingTourProps {
  onComplete: () => void
}

export function OnboardingTour({ onComplete }: OnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0)

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }

  const handleSkip = () => {
    onComplete()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-card rounded-2xl max-w-md w-full p-8 shadow-2xl relative"
        >
          {/* Close button */}
          <button
            onClick={handleSkip}
            className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-stone" />
          </button>

          {/* Content */}
          <div className="text-center mb-8">
            <motion.div
              key={currentStep}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-5xl mb-4"
            >
              {tourSteps[currentStep].icon}
            </motion.div>

            <motion.div
              key={`content-${currentStep}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="font-serif text-2xl text-charcoal mb-2">
                {tourSteps[currentStep].title}
              </h2>
              <p className="text-stone text-sm leading-relaxed">
                {tourSteps[currentStep].description}
              </p>
            </motion.div>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mb-8">
            {tourSteps.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setCurrentStep(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentStep
                    ? "w-6 bg-gold"
                    : idx < currentStep
                      ? "w-2 bg-gold"
                      : "w-2 bg-border"
                }`}
              />
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleSkip}
              className="flex-1 px-4 py-3 bg-secondary border border-border rounded-lg hover:border-gold/50 transition-colors text-charcoal font-medium"
            >
              Skip Tour
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="flex-1 px-4 py-3 bg-charcoal text-cream rounded-lg hover:shadow-lg transition-all font-medium flex items-center justify-center gap-2"
            >
              {currentStep === tourSteps.length - 1 ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Start
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </div>

          {/* Step counter */}
          <p className="text-xs text-stone text-center mt-4">
            Step {currentStep + 1} of {tourSteps.length}
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
