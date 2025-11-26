"use client"

import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface DataPoint {
  id: number
  x: number
  y: number
  size: number
  speed: number
  delay: number
  path: "horizontal" | "vertical" | "diagonal"
}

export function DataFlowAnimation() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const isDark = theme === "dark"
    const pointCount = Math.min(30, Math.max(15, window.innerWidth / 50))
    const newPoints: DataPoint[] = []

    const paths: ("horizontal" | "vertical" | "diagonal")[] = ["horizontal", "vertical", "diagonal"]

    for (let i = 0; i < pointCount; i++) {
      const path = paths[Math.floor(Math.random() * paths.length)]
      let x, y

      // Position based on path type
      if (path === "horizontal") {
        x = -5 // Start off-screen
        y = Math.random() * 100
      } else if (path === "vertical") {
        x = Math.random() * 100
        y = -5 // Start off-screen
      } else {
        // diagonal
        x = -5 // Start off-screen
        y = -5 // Start off-screen
      }

      newPoints.push({
        id: i,
        x,
        y,
        size: Math.random() * 1.5 + 0.5, // 0.5-2px
        speed: Math.random() * 15 + 10, // 10-25s
        delay: Math.random() * 1, // Reduced to max 1s delay for faster initial animation
        path,
      })
    }

    setDataPoints(newPoints)
  }, [mounted, theme])

  if (!mounted) return null

  const isDark = theme === "dark"
  const pointColor = isDark ? "rgba(255, 255, 255, 0.6)" : "rgba(0, 0, 0, 0.4)"

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dataPoints.map((point) => {
        // Calculate end position based on path type
        let endX, endY

        if (point.path === "horizontal") {
          endX = 105 // End off-screen
          endY = point.y
        } else if (point.path === "vertical") {
          endX = point.x
          endY = 105 // End off-screen
        } else {
          // diagonal
          endX = 105 // End off-screen
          endY = 105 // End off-screen
        }

        return (
          <motion.div
            key={point.id}
            className="absolute rounded-full"
            style={{
              width: `${point.size}px`,
              height: `${point.size}px`,
              backgroundColor: pointColor,
              boxShadow: `0 0 ${point.size * 2}px ${point.size / 2}px ${pointColor}`,
              left: `${point.x}%`,
              top: `${point.y}%`,
              opacity: 0,
            }}
            initial={{
              left: `${point.x}%`,
              top: `${point.y}%`,
              opacity: 0,
            }}
            animate={{
              left: `${endX}%`,
              top: `${endY}%`,
              opacity: [0, 0.8, 0.8, 0],
            }}
            transition={{
              duration: point.speed,
              delay: point.delay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        )
      })}
    </div>
  )
}

