'use client'

import { createContext, useContext, ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

interface MotionContextType {
  shouldReduceMotion: boolean
  motionPreference: 'full' | 'reduced' | 'system'
  setPreference: (preference: 'full' | 'reduced' | 'system') => void
}

const MotionContext = createContext<MotionContextType | undefined>(undefined)

export function MotionProvider({ children }: { children: ReactNode }) {
  const motion = useReducedMotion()

  return (
    <MotionContext.Provider value={motion}>
      {children}
    </MotionContext.Provider>
  )
}

export function useMotionPreference() {
  const context = useContext(MotionContext)
  if (!context) {
    throw new Error('useMotionPreference must be used within MotionProvider')
  }
  return context
}
