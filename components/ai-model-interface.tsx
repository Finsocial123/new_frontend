"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { EnhancedButton } from "@/components/ui-button"
import { EnhancedTextarea } from "@/components/enhanced-textarea"
import { Clock, Send, X, Sparkles, RefreshCw, AlertCircle } from "lucide-react"

interface AIModelInterfaceProps {
  modelName: string
  modelRate: number // Now rate per hour
  initialBalance: number
  onClose: () => void
  onBalanceUpdate: (newBalance: number) => void
}

export function AIModelInterface({
  modelName,
  modelRate,
  initialBalance,
  onClose,
  onBalanceUpdate,
}: AIModelInterfaceProps) {
  const [balance, setBalance] = useState(initialBalance)
  // Calculate seconds based on hourly rate
  const [remainingSeconds, setRemainingSeconds] = useState(Math.floor((initialBalance / modelRate) * 3600))
  const [prompt, setPrompt] = useState("")
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    { role: "system", content: `Welcome to ${modelName}! How can I assist you today?` },
  ])
  const [isGenerating, setIsGenerating] = useState(false)
  const [sessionEnded, setSessionEnded] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const previousBalanceRef = useRef(initialBalance)

  // Timer effect - only updates local state
  useEffect(() => {
    // Start the timer
    timerRef.current = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          // End session when time runs out
          clearInterval(timerRef.current as NodeJS.Timeout)
          setSessionEnded(true)
          return 0
        }
        return prev - 1
      })

      // Update balance based on rate per second (hourly rate / 3600)
      setBalance((prev) => {
        const newBalance = Math.max(0, prev - modelRate / 3600)
        return newBalance
      })
    }, 1000)

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [modelRate])

  // Separate effect to notify parent of balance changes
  useEffect(() => {
    // Only notify parent if balance has actually changed
    if (balance !== previousBalanceRef.current) {
      previousBalanceRef.current = balance
      onBalanceUpdate(balance)

      // Check if session ended
      if (balance <= 0 && !sessionEnded) {
        setSessionEnded(true)
      }
    }
  }, [balance, onBalanceUpdate, sessionEnded])

  // Format time as hh:mm:ss
  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
    }
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
  }

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Simulate AI response
  const generateResponse = async (userPrompt: string) => {
    setIsGenerating(true)

    // Add user message
    setMessages((prev) => [...prev, { role: "user", content: userPrompt }])

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Generate dummy response based on model name
    let response = ""
    if (modelName.includes("Finance")) {
      response = `Based on financial analysis, ${userPrompt} could be approached by considering market trends, risk assessment, and portfolio diversification. Would you like me to elaborate on any specific aspect?`
    } else if (modelName.includes("Creative")) {
      response = `Your request about "${userPrompt}" sparks several creative possibilities. I can suggest innovative approaches that blend traditional methods with cutting-edge techniques. What specific direction interests you most?`
    } else {
      response = `I've analyzed "${userPrompt}" and found several interesting insights. This topic has multiple dimensions we can explore together. Would you like me to focus on practical applications or theoretical foundations?`
    }

    // Add AI response
    setMessages((prev) => [...prev, { role: "system", content: response }])
    setIsGenerating(false)
    setPrompt("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (prompt.trim() && !isGenerating && !sessionEnded) {
      generateResponse(prompt)
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-full max-w-4xl h-[80vh] bg-card border border-primary/20 rounded-xl shadow-xl flex flex-col"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 20 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-primary/10">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="font-bold text-lg">{modelName}</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm font-mono">{formatTime(remainingSeconds)}</span>
            </div>

            <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full">
              <span className="text-sm font-mono">${balance.toFixed(2)} remaining</span>
            </div>

            <EnhancedButton size="sm" variant="ghost" onClick={onClose} className="rounded-full h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </EnhancedButton>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <motion.div
              key={index}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}
              >
                {message.content}
              </div>
            </motion.div>
          ))}
          <div ref={messagesEndRef} />

          {isGenerating && (
            <div className="flex justify-start">
              <motion.div
                className="bg-muted p-3 rounded-lg flex items-center gap-2"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
              >
                <RefreshCw className="h-4 w-4 animate-spin" />
                Generating response...
              </motion.div>
            </div>
          )}

          {sessionEnded && (
            <motion.div
              className="bg-destructive/10 border border-destructive/20 p-4 rounded-lg flex items-center gap-2 text-destructive"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <AlertCircle className="h-5 w-5" />
              <div>
                <p className="font-medium">Session ended</p>
                <p className="text-sm">Your balance has been depleted. Add more credits to continue.</p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-primary/10">
          <div className="flex gap-2">
            <EnhancedTextarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={sessionEnded ? "Session ended. Add more credits to continue." : "Ask something..."}
              className="flex-1 min-h-[50px] max-h-[150px]"
              disabled={isGenerating || sessionEnded}
            />
            <EnhancedButton
              type="submit"
              disabled={!prompt.trim() || isGenerating || sessionEnded}
              className="self-end"
            >
              <Send className="h-4 w-4" />
            </EnhancedButton>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

