"use client"

import { motion } from "framer-motion"

interface BlurLoaderProps {
  isLoading: boolean
  message?: string
}

export function BlurLoader({ isLoading, message = "Processing your request..." }: BlurLoaderProps) {
  if (!isLoading) return null

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-background/70"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="bg-card border border-primary/10 rounded-xl p-8 shadow-lg max-w-md w-full text-center">
        <div className="flex flex-col items-center">
          <div className="relative w-16 h-16 mb-4">
            {/* Animated circles */}
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-1 rounded-full border-4 border-r-primary border-t-transparent border-b-transparent border-l-transparent"
              animate={{ rotate: -360 }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-2 rounded-full border-4 border-b-primary border-t-transparent border-r-transparent border-l-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
          </div>

          <motion.h3
            className="text-xl font-bold mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Please Wait
          </motion.h3>

          <motion.p
            className="text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {message}
          </motion.p>
        </div>
      </div>
    </motion.div>
  )
}

