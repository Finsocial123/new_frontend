'use client'

import { useState, useEffect, useRef } from 'react'

interface PreloaderProps {
  onRevealStart: () => void
  onComplete: () => void
}

export default function Preloader({ onRevealStart, onComplete }: PreloaderProps) {
  const [stage, setStage] = useState<'black' | 'iceberg' | 'reveal' | 'complete'>('black')
  const hasStarted = useRef(false)
  const revealTimerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Prevent double execution in React Strict Mode
    if (hasStarted.current) return
    hasStarted.current = true

    // Consistent slower timing
    const timer1 = setTimeout(() => {
      setStage('iceberg')
    }, 1000) // Show black screen for 1 second

    const timer2 = setTimeout(() => {
      setStage('reveal')
      onRevealStart() // Notify that reveal is starting
      // Start timer for reveal completion
      const timer3 = setTimeout(() => {
        setStage('complete')
        onComplete()
      }, 3000) // 2.2s for all panels to finish
      // Store timer3 in ref for cleanup
      revealTimerRef.current = timer3
    }, 4000) // Show ICEBERG animation for 2 seconds (4s - 2s = 2s)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      if (revealTimerRef.current) {
        clearTimeout(revealTimerRef.current)
      }
    }
  }, [onRevealStart, onComplete])

  if (stage === 'complete') return null

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden">
      {/* Black Screen Stage */}
      {stage === 'black' && (
        <div className="absolute inset-0 bg-black" />
      )}

      {/* ICEBERG Text Animation Stage */}
      {stage === 'iceberg' && (
        <div className="absolute inset-0 bg-black flex items-center justify-center">
          {/* Main ICEBERG Text with Reveal Animation */}
          <div className="relative">
            {/* Background panels with nature imagery effect */}
            <div className="absolute inset-0 -z-10">
              <div className="grid grid-cols-4 h-screen w-screen">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="relative overflow-hidden"
                    style={{
                      animationDelay: `${i * 0.1}s`,
                    }}
                  >
                    {/* Simulate nature background with CSS gradients */}
                    <div 
                      className="w-full h-full animate-reveal-bg"
                      style={{
                        background: i % 2 === 0 
                          ? 'linear-gradient(135deg, #1a4a3a 0%, #2d5a4a 50%, #0f2f2a 100%)'
                          : 'linear-gradient(135deg, #4a6741 0%, #2a4a3a 50%, #1a3a2a 100%)',
                        backgroundSize: '200% 200%',
                        animation: `reveal-nature ${0.8 + i * 0.1}s ease-out forwards`,
                      }}
                    />
                    {/* Overlay pattern to simulate leaves/nature */}
                    <div 
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage: `radial-gradient(circle at ${20 + i * 10}% 30%, rgba(255,255,255,0.1) 1px, transparent 1px),
                                        radial-gradient(circle at ${30 + i * 15}% 70%, rgba(255,255,255,0.05) 2px, transparent 2px),
                                        radial-gradient(circle at ${50 + i * 8}% 50%, rgba(255,255,255,0.08) 1px, transparent 1px)`,
                        backgroundSize: '30px 30px, 50px 50px, 40px 40px',
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* ICEBERG Text */}
            <div className="relative z-10 text-white font-bold tracking-wider select-none">
              <div className="text-[15vw] leading-none text-center overflow-hidden">
                {'FINSOCIAL'.split('').map((letter, index) => (
                  <span
                    key={index}
                    className="inline-block animate-letter-reveal"
                    style={{
                      animationDelay: `${0.5 + index * 0.1}s`,
                      animationFillMode: 'both',
                    }}
                  >
                    {letter}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Right to Left Reveal Stage */}
      {stage === 'reveal' && (
        <div className="absolute inset-0 bg-transparent">
          {/* Sliding black panels that reveal the main website underneath */}
          <div className="grid grid-cols-4 h-screen w-screen">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-black animate-slide-left relative z-10"
                style={{
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: '1.2s',
                  animationFillMode: 'forwards',
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}