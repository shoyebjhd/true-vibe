'use client'

import { useEffect, useState } from 'react'

export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [motionPreference, setMotionPreference] = useState<'full' | 'reduced' | 'system'>('system')

  useEffect(() => {
    // Check system preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches)
    }

    handleChange()
    mediaQuery.addEventListener('change', handleChange)

    // Check localStorage for user preference
    const userPreference = localStorage.getItem('motion-preference') as 'full' | 'reduced' | 'system' | null
    if (userPreference) {
      setMotionPreference(userPreference)
    }

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const shouldReduceMotion = () => {
    if (motionPreference === 'full') return false
    if (motionPreference === 'reduced') return true
    return prefersReducedMotion
  }

  const setPreference = (preference: 'full' | 'reduced' | 'system') => {
    setMotionPreference(preference)
    localStorage.setItem('motion-preference', preference)
  }

  return {
    shouldReduceMotion: shouldReduceMotion(),
    prefersReducedMotion,
    motionPreference,
    setPreference,
  }
}
