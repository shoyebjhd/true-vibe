"use client"

import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { HeroSection } from "@/components/truevibe/hero-section"
import { PhotoUploader } from "@/components/truevibe/photo-uploader"
import { AnalysisState } from "@/components/truevibe/analysis-state"
import { ResultsDashboard } from "@/components/truevibe/results-dashboard"
import { Footer } from "@/components/truevibe/footer"
import { ThemeToggle } from "@/components/truevibe/theme-toggle"
import { OnboardingTour } from "@/components/truevibe/onboarding-tour"
import { KeyboardShortcuts } from "@/components/truevibe/keyboard-shortcuts"
import { ColorblindAccessibility } from "@/components/truevibe/colorblind-accessibility"
import { SwipeGestureHandler, MobileOptimizationHint } from "@/components/truevibe/swipe-gesture-handler"
import { MotionSettingsPanel } from "@/components/seo/motion-settings-panel"

type AppState = "idle" | "uploaded" | "analyzing" | "complete"

export default function TrueVibeAI() {
  const [appState, setAppState] = useState<AppState>("idle")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [showTour, setShowTour] = useState(false)

  useEffect(() => {
    // Check if user has seen the tour
    const hasSeenTour = localStorage.getItem("truevibe-tour-complete")
    if (!hasSeenTour && appState === "idle") {
      setShowTour(true)
    }
  }, [appState])

  const handleImageUpload = (imageUrl: string) => {
    if (imageUrl) {
      setUploadedImage(imageUrl)
      setAppState("uploaded")
    } else {
      setUploadedImage(null)
      setAppState("idle")
    }
  }

  const handleAnalyze = () => {
    setAppState("analyzing")
  }

  const handleAnalysisComplete = () => {
    setAppState("complete")
  }

  const handleReset = () => {
    setAppState("idle")
    setUploadedImage(null)
  }

  const handleTourComplete = () => {
    setShowTour(false)
    localStorage.setItem("truevibe-tour-complete", "true")
  }

  return (
    <main className="min-h-screen">
      {/* Onboarding Tour */}
      {showTour && <OnboardingTour onComplete={handleTourComplete} />}

      {/* Accessibility Features */}
      <ThemeToggle />
      <KeyboardShortcuts />
      <ColorblindAccessibility />
      <SwipeGestureHandler />
      <MobileOptimizationHint />
      <MotionSettingsPanel />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.a
            href="/"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-serif text-xl text-charcoal"
          >
            TrueVibe
          </motion.a>

          {appState === "complete" && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={handleReset}
              className="text-sm text-stone hover:text-gold transition-colors"
            >
              Start Over
            </motion.button>
          )}
        </div>
      </nav>

      {/* Main content */}
      <AnimatePresence mode="wait">
        {appState !== "complete" ? (
          <motion.div
            key="upload-flow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Hero Section */}
            <HeroSection />

            {/* Photo Uploader */}
            {appState !== "analyzing" && (
              <PhotoUploader
                onImageUpload={handleImageUpload}
                onAnalyze={handleAnalyze}
                uploadedImage={uploadedImage}
                isAnalyzing={appState === "analyzing"}
              />
            )}

            {/* Analysis State */}
            {appState === "analyzing" && uploadedImage && (
              <AnalysisState
                uploadedImage={uploadedImage}
                onComplete={handleAnalysisComplete}
              />
            )}
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-20"
          >
            {uploadedImage && <ResultsDashboard uploadedImage={uploadedImage} />}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <Footer showShare={appState === "complete"} />
    </main>
  )
}
