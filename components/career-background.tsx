"use client"

import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function CareerBackground() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isDark = theme === "dark"

  // Career-related words for the background
  const careerWords = [
    "Innovation",
    "Leadership",
    "Growth",
    "Collaboration",
    "Excellence",
    "Technology",
    "Development",
    "Success",
    "Opportunity",
    "Creativity",
    "Passion",
    "Vision",
    "AI",
    "Blockchain",
    "Finance",
    "Future",
  ]

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* 
      // Previous background implementation (commented out)
      <div className="absolute bottom-0 left-0 right-0 h-[40vh]">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          fill={isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.03)"}
        >
          <motion.path
            d="M0,400 L0,250 L50,250 L50,150 L100,150 L100,200 L150,200 L150,100 L200,100 L200,150 L250,150 L250,50 L300,50 L300,150 L350,150 L350,200 L400,200 L400,100 L450,100 L450,150 L500,150 L500,200 L550,200 L550,250 L600,250 L600,150 L650,150 L650,100 L700,100 L700,50 L750,50 L750,150 L800,150 L800,200 L850,200 L850,100 L900,100 L900,150 L950,150 L950,50 L1000,50 L1000,150 L1050,150 L1050,200 L1100,200 L1100,250 L1150,250 L1150,150 L1200,150 L1200,100 L1250,100 L1250,150 L1300,150 L1300,200 L1350,200 L1350,250 L1400,250 L1400,300 L1440,300 L1440,400 Z"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
          />

          {Array.from({ length: 30 }).map((_, i) => (
            <motion.rect
              key={`window-${i}`}
              x={100 + i * 45}
              y={150 + (i % 3) * 30}
              width="10"
              height="15"
              fill={isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.8, 0.4, 0.9, 0.3] }}
              transition={{
                duration: 4,
                delay: i * 0.1,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />
          ))}
        </svg>
      </div>

      <div className="absolute inset-0">
        <motion.div
          className="absolute left-[10%] top-[15%]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <svg
            width="120"
            height="120"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isDark ? "rgba(96, 165, 250, 0.2)" : "rgba(59, 130, 246, 0.2)"}
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
        </motion.div>

        <motion.div
          className="absolute right-[8%] top-[12%]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <svg
            width="150"
            height="150"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isDark ? "rgba(96, 165, 250, 0.2)" : "rgba(59, 130, 246, 0.2)"}
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        </motion.div>

        <motion.div
          className="absolute right-[15%] top-[25%]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <svg
            width="180"
            height="180"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isDark ? "rgba(96, 165, 250, 0.2)" : "rgba(59, 130, 246, 0.2)"}
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
          </svg>
        </motion.div>
      </div>

      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => {
          const size = Math.random() * 4 + 2
          const x = Math.random() * 100
          const y = Math.random() * 100
          const delay = Math.random() * 5
          const duration = Math.random() * 20 + 10

          return (
            <motion.div
              key={`particle-${i}`}
              className="absolute rounded-full"
              style={{
                width: size,
                height: size,
                left: `${x}%`,
                top: `${y}%`,
                backgroundColor: isDark
                  ? i % 5 === 0
                    ? "rgba(96, 165, 250, 0.3)"
                    : "rgba(255, 255, 255, 0.1)"
                  : i % 5 === 0
                    ? "rgba(59, 130, 246, 0.3)"
                    : "rgba(0, 0, 0, 0.1)",
              }}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.7, 0],
                y: [0, -30],
              }}
              transition={{
                duration,
                delay,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          )
        })}
      </div>
      */}

      {/* NEW BACKGROUND: Modern Grid with Career Words */}

      {/* Animated grid lines */}
      <div className="absolute inset-0">
        {/* Horizontal lines */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`h-line-${i}`}
            className="absolute left-0 right-0 h-px"
            style={{
              top: `${(i + 1) * 12}%`,
              backgroundColor: isDark ? "rgba(255, 255, 255, 0.07)" : "rgba(0, 0, 0, 0.05)",
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: i * 0.1 }}
          />
        ))}

        {/* Vertical lines */}
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={`v-line-${i}`}
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: `${(i + 1) * 9}%`,
              backgroundColor: isDark ? "rgba(255, 255, 255, 0.07)" : "rgba(0, 0, 0, 0.05)",
            }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: i * 0.1 }}
          />
        ))}
      </div>

      {/* Career words floating in the background */}
      <div className="absolute inset-0">
        {careerWords.map((word, i) => {
          const x = (i % 4) * 25 + Math.random() * 10
          const y = Math.floor(i / 4) * 25 + Math.random() * 10
          const size = Math.random() * 0.5 + 0.8 // 0.8 to 1.3 scale
          const delay = Math.random() * 5
          const duration = Math.random() * 5 + 8 // 8-13 seconds

          return (
            <motion.div
              key={`word-${i}`}
              className="absolute font-bold"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                color: isDark
                  ? i % 3 === 0
                    ? "rgba(96, 165, 250, 0.3)"
                    : "rgba(255, 255, 255, 0.1)"
                  : i % 3 === 0
                    ? "rgba(59, 130, 246, 0.3)"
                    : "rgba(0, 0, 0, 0.07)",
                fontSize: `${Math.floor(size * 2 + 1)}rem`,
                opacity: 0,
              }}
              animate={{
                opacity: [0, 0.7, 0],
                scale: [0.9, 1, 0.95],
                y: [0, -10, 0],
              }}
              transition={{
                duration,
                delay,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: Math.random() * 5 + 5,
              }}
            >
              {word}
            </motion.div>
          )
        })}
      </div>

      {/* Animated gradient blobs */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Blue blob */}
        <motion.div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "40vw",
            height: "40vw",
            background: isDark
              ? "radial-gradient(circle, rgba(96, 165, 250, 0.15) 0%, rgba(96, 165, 250, 0) 70%)"
              : "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 70%)",
            top: "20%",
            right: "10%",
          }}
          animate={{
            x: [0, 30, 0, -30, 0],
            y: [0, -30, 0, 30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "mirror",
          }}
        />

        {/* Primary blob */}
        <motion.div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "35vw",
            height: "35vw",
            background: isDark
              ? "radial-gradient(circle, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0) 70%)"
              : "radial-gradient(circle, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0) 70%)",
            bottom: "10%",
            left: "15%",
          }}
          animate={{
            x: [0, -40, 0, 40, 0],
            y: [0, 40, 0, -40, 0],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "mirror",
          }}
        />
      </div>

      {/* Animated career-related shapes */}
      <div className="absolute inset-0">
        {/* Abstract briefcase shape */}
        <motion.div
          className="absolute left-[10%] top-[15%]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <svg width="120" height="120" viewBox="0 0 100 100">
            <motion.rect
              x="20"
              y="30"
              width="60"
              height="50"
              rx="5"
              fill="none"
              stroke={isDark ? "rgba(96, 165, 250, 0.3)" : "rgba(59, 130, 246, 0.3)"}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
            />
            <motion.path
              d="M35 30 V20 H65 V30"
              fill="none"
              stroke={isDark ? "rgba(96, 165, 250, 0.3)" : "rgba(59, 130, 246, 0.3)"}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 1 }}
            />
            <motion.line
              x1="20"
              y1="45"
              x2="80"
              y2="45"
              stroke={isDark ? "rgba(96, 165, 250, 0.3)" : "rgba(59, 130, 246, 0.3)"}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
            />
          </svg>
        </motion.div>

        {/* Abstract growth chart */}
        <motion.div
          className="absolute right-[10%] top-[20%]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <svg width="150" height="150" viewBox="0 0 100 100">
            <motion.path
              d="M10 80 L30 60 L50 65 L70 40 L90 20"
              fill="none"
              stroke={isDark ? "rgba(96, 165, 250, 0.3)" : "rgba(59, 130, 246, 0.3)"}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2 }}
            />
            <motion.line
              x1="10"
              y1="10"
              x2="10"
              y2="80"
              stroke={isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)"}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <motion.line
              x1="10"
              y1="80"
              x2="90"
              y2="80"
              stroke={isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)"}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </svg>
        </motion.div>

        {/* Abstract network/people */}
        <motion.div
          className="absolute right-[25%] top-[60%]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <svg width="130" height="130" viewBox="0 0 100 100">
            <motion.circle
              cx="50"
              cy="30"
              r="15"
              fill="none"
              stroke={isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)"}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5 }}
            />
            <motion.circle
              cx="20"
              cy="70"
              r="12"
              fill="none"
              stroke={isDark ? "rgba(96, 165, 250, 0.3)" : "rgba(59, 130, 246, 0.3)"}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.3 }}
            />
            <motion.circle
              cx="80"
              cy="70"
              r="12"
              fill="none"
              stroke={isDark ? "rgba(96, 165, 250, 0.3)" : "rgba(59, 130, 246, 0.3)"}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.6 }}
            />
            <motion.line
              x1="50"
              y1="45"
              x2="20"
              y2="58"
              stroke={isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)"}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
            />
            <motion.line
              x1="50"
              y1="45"
              x2="80"
              y2="58"
              stroke={isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)"}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/10 to-background/80 pointer-events-none" />
    </div>
  )
}

