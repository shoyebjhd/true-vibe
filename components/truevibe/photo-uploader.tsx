"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, Info, Camera, Sun, Sparkles, X } from "lucide-react"

interface PhotoUploaderProps {
  onImageUpload: (imageUrl: string) => void
  onAnalyze: () => void
  uploadedImage: string | null
  isAnalyzing: boolean
}

export function PhotoUploader({ onImageUpload, onAnalyze, uploadedImage, isAnalyzing }: PhotoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [showGuidelines, setShowGuidelines] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        onImageUpload(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [onImageUpload])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        onImageUpload(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const guidelines = [
    { icon: Camera, text: "Front-facing selfie" },
    { icon: Sun, text: "Natural daylight" },
    { icon: Sparkles, text: "No makeup preferred" },
  ]

  return (
    <section id="uploader" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
            Upload Your Photo
          </h2>
          <p className="text-stone max-w-lg mx-auto">
            For the most accurate analysis, please follow our photo guidelines
          </p>
        </motion.div>

        {/* Uploader area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              relative border-2 border-dashed rounded-lg transition-all duration-300 overflow-hidden
              ${isDragging ? "border-gold bg-gold/5" : "border-border bg-card"}
              ${uploadedImage ? "aspect-square md:aspect-video" : "aspect-square md:aspect-video"}
            `}
          >
            <AnimatePresence mode="wait">
              {uploadedImage ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0"
                >
                  <img
                    src={uploadedImage}
                    alt="Uploaded preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => onImageUpload("")}
                    className="absolute top-4 right-4 p-2 bg-charcoal/80 text-cream rounded-full hover:bg-charcoal transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              ) : (
                <motion.label
                  key="upload"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer p-8"
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <motion.div
                    animate={{ scale: isDragging ? 1.1 : 1 }}
                    className="w-16 h-16 mb-6 rounded-full bg-secondary flex items-center justify-center"
                  >
                    <Upload className="w-7 h-7 text-stone" />
                  </motion.div>
                  <p className="text-lg text-charcoal font-medium mb-2">
                    Drop your photo here
                  </p>
                  <p className="text-sm text-stone mb-6">
                    or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Supports JPG, PNG up to 10MB
                  </p>
                </motion.label>
              )}
            </AnimatePresence>
          </div>

          {/* Guidelines tooltip */}
          <div className="absolute -top-2 -right-2 md:right-4 md:top-4 z-10">
            <button
              onMouseEnter={() => setShowGuidelines(true)}
              onMouseLeave={() => setShowGuidelines(false)}
              onClick={() => setShowGuidelines(!showGuidelines)}
              className="p-2 bg-card border border-border rounded-full shadow-lg hover:shadow-xl transition-shadow"
            >
              <Info className="w-5 h-5 text-stone" />
            </button>
            <AnimatePresence>
              {showGuidelines && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="absolute right-0 top-12 w-64 p-4 bg-card border border-border rounded-lg shadow-xl z-20"
                >
                  <p className="font-medium text-charcoal mb-3 text-sm">Photo Guidelines</p>
                  <div className="space-y-3">
                    {guidelines.map(({ icon: Icon, text }) => (
                      <div key={text} className="flex items-center gap-3 text-sm text-stone">
                        <Icon className="w-4 h-4 text-gold" />
                        <span>{text}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Analyze button */}
        <AnimatePresence>
          {uploadedImage && !isAnalyzing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-8 text-center"
            >
              <button
                onClick={onAnalyze}
                className="group relative inline-flex items-center gap-3 px-10 py-4 bg-charcoal text-cream font-medium tracking-wide rounded-sm overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-charcoal/20"
              >
                <Sparkles className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Analyze My Colors</span>
                <div className="absolute inset-0 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
