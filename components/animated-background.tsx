"use client"

import type React from "react"

import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface AnimatedShapeProps {
  size: number
  x: number
  y: number
  duration: number
  delay: number
  rotate?: boolean
  type: "circle" | "square" | "triangle" | "donut"
  theme: string | undefined
}

const AnimatedShape = ({ size, x, y, duration, delay, rotate = false, type, theme }: AnimatedShapeProps) => {
  const getShapeElement = () => {
    const isDark = theme === "dark"
    const primaryColor = isDark ? "rgba(255, 255, 255, 0.07)" : "rgba(0, 0, 0, 0.05)"
    const secondaryColor = isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.03)"

    switch (type) {
      case "circle":
        return (
          <div
            className="rounded-full"
            style={{
              width: size,
              height: size,
              background: primaryColor,
            }}
          />
        )
      case "square":
        return (
          <div
            className="rounded-md"
            style={{
              width: size,
              height: size,
              background: secondaryColor,
            }}
          />
        )
      case "triangle":
        return (
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: `${size / 2}px solid transparent`,
              borderRight: `${size / 2}px solid transparent`,
              borderBottom: `${size}px solid ${primaryColor}`,
            }}
          />
        )
      case "donut":
        return (
          <div
            className="rounded-full border-4"
            style={{
              width: size,
              height: size,
              borderColor: secondaryColor,
              background: "transparent",
            }}
          />
        )
      default:
        return (
          <div
            className="rounded-full"
            style={{
              width: size,
              height: size,
              background: primaryColor,
            }}
          />
        )
    }
  }

  return (
    <motion.div
      className="absolute"
      initial={{ x, y, opacity: 0 }}
      animate={{
        x: [x, x + 20, x - 20, x],
        y: [y, y - 30, y + 30, y],
        opacity: [0, 1, 1, 0],
        rotate: rotate ? [0, 180, 360] : 0,
      }}
      transition={{
        duration,
        delay,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      {getShapeElement()}
    </motion.div>
  )
}

export function AnimatedBackground() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [shapes, setShapes] = useState<React.ReactNode[]>([])

  // Generate random shapes
  useEffect(() => {
    if (!mounted) return

    const windowWidth = typeof window !== "undefined" ? window.innerWidth : 1200
    const windowHeight = typeof window !== "undefined" ? window.innerHeight : 800

    const shapeTypes: ("circle" | "square" | "triangle" | "donut")[] = ["circle", "square", "triangle", "donut"]
    const newShapes = []

    // Generate 15-25 shapes based on screen size
    const numShapes = Math.min(25, Math.max(15, Math.floor((windowWidth * windowHeight) / 50000)))

    for (let i = 0; i < numShapes; i++) {
      const size = Math.random() * 60 + 20 // 20-80px
      const x = Math.random() * windowWidth
      const y = Math.random() * windowHeight * 2 // Double the height to spread shapes throughout the page
      const duration = Math.random() * 20 + 15 // 15-35s
      const delay = Math.random() * 5 // 0-5s
      const rotate = Math.random() > 0.5
      const type = shapeTypes[Math.floor(Math.random() * shapeTypes.length)]

      newShapes.push(
        <AnimatedShape
          key={i}
          size={size}
          x={x}
          y={y}
          duration={duration}
          delay={delay}
          rotate={rotate}
          type={type}
          theme={theme}
        />,
      )
    }

    setShapes(newShapes)
  }, [mounted, theme])

  // Handle mounting to avoid hydration issues
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">{shapes}</div>
}

