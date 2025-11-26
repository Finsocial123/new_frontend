'use client'

import { useState, useEffect, useRef } from 'react'
import Preloader from './preloader'

interface PreloaderWrapperProps {
  children: React.ReactNode
}

export default function PreloaderWrapper({ children }: PreloaderWrapperProps) {
  const [preloaderStage, setPreloaderStage] = useState<'loading' | 'revealing' | 'complete'>('loading')
  const hasCompleted = useRef(false)

  const handlePreloaderReveal = () => {
    if (!hasCompleted.current) {
      setPreloaderStage('revealing')
    }
  }

  const handlePreloaderComplete = () => {
    if (!hasCompleted.current) {
      hasCompleted.current = true // lock it
      setPreloaderStage('complete')
    }
  }

  // Force completion after a maximum time
  useEffect(() => {
    const maxTimer = setTimeout(() => {
      if (!hasCompleted.current) {
        hasCompleted.current = true
        setPreloaderStage('revealing')
        setTimeout(() => setPreloaderStage('complete'), 500) // 600ms for smooth transition
      }
    }, 5000) // Force complete after 5.3 seconds maximum

    return () => clearTimeout(maxTimer)
  }, [])

  // Prevent scrolling during loading
  useEffect(() => {
    if (preloaderStage === 'loading') {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [preloaderStage])

  return (
    <div className="relative">
      <div className="relative">{children}</div>

      {/* ✅ Preloader shown only once */}
      {!hasCompleted.current && preloaderStage !== 'complete' && (
        <Preloader
          onRevealStart={handlePreloaderReveal}
          onComplete={handlePreloaderComplete}
        />
      )}
    </div>
  )
}
