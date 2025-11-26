"use client"

import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Mail, MessageSquare, Phone, Users, Globe, MapPin } from "lucide-react"

export function ContactBackground() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isDark = theme === "dark"

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base Background - different for dark/light modes */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? "bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900"
            : "bg-gradient-to-br from-blue-50 via-white to-blue-50"
        }`}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      {/* Floating communication icons */}
      <div className="absolute inset-0">
        {[
          { Icon: Mail, x: "15%", y: "20%", size: 80, delay: 0.2 },
          { Icon: MessageSquare, x: "75%", y: "15%", size: 100, delay: 0.4 },
          { Icon: Phone, x: "25%", y: "70%", size: 90, delay: 0.6 },
          { Icon: Users, x: "80%", y: "65%", size: 70, delay: 0.8 },
          { Icon: Globe, x: "40%", y: "30%", size: 85, delay: 1.0 },
          { Icon: MapPin, x: "60%", y: "80%", size: 75, delay: 1.2 },
        ].map((item, i) => (
          <motion.div
            key={`icon-${i}`}
            className="absolute"
            style={{
              left: item.x,
              top: item.y,
              color: isDark ? "rgba(255, 255, 255, 0.07)" : "rgba(0, 0, 0, 0.05)",
            }}
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{
              opacity: 1,
              scale: [0.5, 1.2, 1],
              rotate: [isDark ? -10 : 10, 0],
            }}
            transition={{ duration: 2, delay: item.delay }}
          >
            <item.Icon size={item.size} />
          </motion.div>
        ))}
      </div>

      {/* Animated connection lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Connection paths */}
        {[
          "M20,20 C30,40 70,30 80,50",
          "M10,50 C30,30 70,70 90,30",
          "M20,80 C40,60 60,70 80,40",
          "M30,10 C50,30 50,70 70,90",
        ].map((path, i) => (
          <motion.path
            key={`connection-${i}`}
            d={path}
            fill="none"
            stroke={isDark ? "rgba(96, 165, 250, 0.2)" : "rgba(59, 130, 246, 0.15)"}
            strokeWidth="0.5"
            strokeDasharray="1,2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3, delay: i * 0.5 }}
          />
        ))}

        {/* Connection nodes */}
        {[
          { cx: 20, cy: 20 },
          { cx: 80, cy: 50 },
          { cx: 10, cy: 50 },
          { cx: 90, cy: 30 },
          { cx: 20, cy: 80 },
          { cx: 80, cy: 40 },
          { cx: 30, cy: 10 },
          { cx: 70, cy: 90 },
        ].map((node, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={node.cx}
            cy={node.cy}
            r="0.7"
            fill={isDark ? "rgba(96, 165, 250, 0.5)" : "rgba(59, 130, 246, 0.4)"}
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

      {/* Light gradient overlay to ensure text readability */}
      <div
        className={`absolute inset-0 ${
          isDark
            ? "bg-gradient-to-t from-gray-900/90 via-transparent to-transparent"
            : "bg-gradient-to-t from-white/80 via-transparent to-transparent"
        }`}
      />
    </div>
  )
}

