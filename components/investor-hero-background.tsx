"use client"

import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { DollarSign, BarChart4, CandlestickChart, TrendingUp, Percent, Briefcase, Building2, Coins } from "lucide-react"

export function InvestorHeroBackground() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isDark = theme === "dark"

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base Background - more dramatic gradient for hero section */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? "bg-gradient-to-br from-gray-900 via-blue-900/30 to-gray-900"
            : "bg-gradient-to-br from-blue-100 via-white to-blue-50"
        }`}
      />

      {/* Animated particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => {
          const size = Math.random() * 4 + 2
          const x = Math.random() * 100
          const y = Math.random() * 100
          const delay = Math.random() * 2
          const duration = Math.random() * 10 + 10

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
                    ? "rgba(96, 165, 250, 0.6)"
                    : "rgba(255, 255, 255, 0.3)"
                  : i % 5 === 0
                    ? "rgba(59, 130, 246, 0.6)"
                    : "rgba(0, 0, 0, 0.2)",
                boxShadow: `0 0 ${size * 2}px ${size / 2}px ${
                  isDark
                    ? i % 5 === 0
                      ? "rgba(96, 165, 250, 0.4)"
                      : "rgba(255, 255, 255, 0.2)"
                    : i % 5 === 0
                      ? "rgba(59, 130, 246, 0.4)"
                      : "rgba(0, 0, 0, 0.1)"
                }`,
              }}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0],
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
              }}
              transition={{
                duration,
                delay,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: Math.random() * 5,
              }}
            />
          )
        })}
      </div>

      {/* Financial data visualization */}
      <div className="absolute inset-0">
        <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Stock market chart lines */}
          <motion.path
            d="M0,50 L10,45 L20,55 L30,40 L40,60 L50,35 L60,65 L70,45 L80,55 L90,30 L100,50"
            fill="none"
            stroke={isDark ? "rgba(96, 165, 250, 0.5)" : "rgba(59, 130, 246, 0.5)"}
            strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3, delay: 0.5 }}
          />

          <motion.path
            d="M0,60 L10,65 L20,55 L30,70 L40,50 L50,65 L60,45 L70,60 L80,40 L90,55 L100,35"
            fill="none"
            stroke={isDark ? "rgba(255, 255, 255, 0.3)" : "rgba(0, 0, 0, 0.3)"}
            strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3, delay: 1 }}
          />

          {/* Candlestick patterns */}
          {Array.from({ length: 10 }).map((_, i) => {
            const x = i * 10
            const open = 70 + Math.random() * 10
            const close = 70 + Math.random() * 10
            const high = Math.min(open, close) - Math.random() * 5
            const low = Math.max(open, close) + Math.random() * 5
            const isUp = close > open

            return (
              <motion.g
                key={`candle-${i}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ duration: 1, delay: 1.5 + i * 0.1 }}
              >
                <line
                  x1={x + 5}
                  y1={high}
                  x2={x + 5}
                  y2={low}
                  stroke={isDark ? "rgba(255, 255, 255, 0.4)" : "rgba(0, 0, 0, 0.4)"}
                  strokeWidth="0.5"
                />
                <rect
                  x={x + 3}
                  y={Math.min(open, close)}
                  width="4"
                  height={Math.abs(close - open)}
                  fill={
                    isUp
                      ? isDark
                        ? "rgba(74, 222, 128, 0.6)"
                        : "rgba(22, 163, 74, 0.6)"
                      : isDark
                        ? "rgba(248, 113, 113, 0.6)"
                        : "rgba(220, 38, 38, 0.6)"
                  }
                />
              </motion.g>
            )
          })}
        </svg>
      </div>

      {/* Floating financial icons with glow effect */}
      <div className="absolute inset-0">
        {[
          { Icon: DollarSign, x: "15%", y: "20%", size: 60, delay: 0.2, glow: true },
          { Icon: BarChart4, x: "80%", y: "25%", size: 70, delay: 0.4, glow: true },
          { Icon: CandlestickChart, x: "25%", y: "75%", size: 65, delay: 0.6, glow: true },
          { Icon: Coins, x: "70%", y: "70%", size: 55, delay: 0.8, glow: true },
          { Icon: TrendingUp, x: "45%", y: "30%", size: 50, delay: 1.0, glow: true },
          { Icon: Building2, x: "60%", y: "15%", size: 65, delay: 1.2, glow: true },
          { Icon: Briefcase, x: "10%", y: "60%", size: 55, delay: 1.4, glow: true },
          { Icon: Percent, x: "85%", y: "50%", size: 45, delay: 1.6, glow: true },
        ].map((item, i) => (
          <motion.div
            key={`icon-${i}`}
            className="absolute"
            style={{
              left: item.x,
              top: item.y,
              color: isDark ? "rgba(255, 255, 255, 0.4)" : "rgba(0, 0, 0, 0.4)",
              filter: item.glow
                ? `drop-shadow(0 0 8px ${isDark ? "rgba(96, 165, 250, 0.8)" : "rgba(59, 130, 246, 0.8)"})`
                : "none",
            }}
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{
              opacity: [0, 0.8, 0.6, 0.8, 0],
              scale: [0.5, 1.2, 1, 1.2, 0.5],
              rotate: [isDark ? -10 : 10, 0, 5, 0, isDark ? -10 : 10],
            }}
            transition={{
              duration: 10,
              delay: item.delay,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: Math.random() * 5,
            }}
          >
            <item.Icon size={item.size} />
          </motion.div>
        ))}
      </div>

      {/* Animated gradient blobs with more intensity for hero */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary blue blob */}
        <motion.div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "50vw",
            height: "50vw",
            background: isDark
              ? "radial-gradient(circle, rgba(96, 165, 250, 0.25) 0%, rgba(96, 165, 250, 0) 70%)"
              : "radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0) 70%)",
            top: "30%",
            right: "10%",
          }}
          animate={{
            x: [0, 30, 0, -30, 0],
            y: [0, -30, 0, 30, 0],
            scale: [1, 1.1, 1, 0.9, 1],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "mirror",
          }}
        />

        {/* Secondary blob */}
        <motion.div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "40vw",
            height: "40vw",
            background: isDark
              ? "radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 70%)"
              : "radial-gradient(circle, rgba(0, 0, 0, 0.08) 0%, rgba(0, 0, 0, 0) 70%)",
            bottom: "20%",
            left: "15%",
          }}
          animate={{
            x: [0, -40, 0, 40, 0],
            y: [0, 40, 0, -40, 0],
            scale: [1, 0.9, 1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "mirror",
          }}
        />

        {/* Accent blob */}
        <motion.div
          className="absolute rounded-full blur-3xl"
          style={{
            width: "30vw",
            height: "30vw",
            background: isDark
              ? "radial-gradient(circle, rgba(96, 165, 250, 0.15) 0%, rgba(96, 165, 250, 0) 70%)"
              : "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 70%)",
            top: "10%",
            left: "25%",
          }}
          animate={{
            x: [0, 20, 0, -20, 0],
            y: [0, -20, 0, 20, 0],
            scale: [1, 1.05, 1, 0.95, 1],
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "mirror",
          }}
        />
      </div>

      {/* Digital circuit pattern overlay */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Circuit paths */}
          {[
            "M10,20 L30,20 L30,40 L50,40 L50,60 L70,60 L70,80 L90,80",
            "M20,10 L20,30 L40,30 L40,50 L60,50 L60,70 L80,70 L80,90",
            "M10,80 L30,80 L30,60 L50,60 L50,40 L70,40 L70,20 L90,20",
            "M20,90 L20,70 L40,70 L40,50 L60,50 L60,30 L80,30 L80,10",
          ].map((path, i) => (
            <motion.path
              key={`circuit-${i}`}
              d={path}
              fill="none"
              stroke={isDark ? "rgba(96, 165, 250, 0.3)" : "rgba(59, 130, 246, 0.2)"}
              strokeWidth="0.5"
              strokeDasharray="1,2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 3, delay: i * 0.5 }}
            />
          ))}

          {/* Circuit nodes */}
          {[
            { cx: 10, cy: 20 },
            { cx: 30, cy: 20 },
            { cx: 30, cy: 40 },
            { cx: 50, cy: 40 },
            { cx: 50, cy: 60 },
            { cx: 70, cy: 60 },
            { cx: 70, cy: 80 },
            { cx: 90, cy: 80 },
            { cx: 20, cy: 10 },
            { cx: 20, cy: 30 },
            { cx: 40, cy: 30 },
            { cx: 40, cy: 50 },
            { cx: 60, cy: 50 },
            { cx: 60, cy: 70 },
            { cx: 80, cy: 70 },
            { cx: 80, cy: 90 },
          ].map((node, i) => (
            <motion.circle
              key={`node-${i}`}
              cx={node.cx}
              cy={node.cy}
              r="0.7"
              fill={isDark ? "rgba(96, 165, 250, 0.7)" : "rgba(59, 130, 246, 0.6)"}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0.7] }}
              transition={{
                duration: 2,
                delay: (i % 8) * 0.2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                repeatDelay: 5,
              }}
            />
          ))}
        </svg>
      </div>

      {/* Binary code overlay */}
      <div className="absolute inset-0 opacity-10 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => {
          const top = Math.random() * 100
          const left = Math.random() * 100
          const fontSize = Math.random() * 0.8 + 0.6 // 0.6-1.4rem

          return (
            <motion.div
              key={`binary-${i}`}
              className="absolute font-mono"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                fontSize: `${fontSize}rem`,
                color: isDark ? "rgba(255, 255, 255, 0.5)" : "rgba(0, 0, 0, 0.5)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.7, 0] }}
              transition={{
                duration: Math.random() * 5 + 5,
                delay: Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: Math.random() * 3,
              }}
            >
              {Array.from({ length: 20 })
                .map(() => Math.round(Math.random()))
                .join("")}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

