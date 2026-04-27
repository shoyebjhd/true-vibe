'use client'

import { useEffect, useRef, useState } from 'react'

export function useScrollVelocity() {
  const [velocity, setVelocity] = useState(0)
  const lastScrollY = useRef(0)
  const lastTime = useRef(Date.now())

  useEffect(() => {
    const handleScroll = () => {
      const now = Date.now()
      const timeDelta = now - lastTime.current
      const scrollDelta = window.scrollY - lastScrollY.current

      if (timeDelta > 0) {
        const currentVelocity = scrollDelta / timeDelta
        setVelocity(currentVelocity)
      }

      lastScrollY.current = window.scrollY
      lastTime.current = now
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return velocity
}
