"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AnimatedText } from "@/components/animated-text"
import { EnhancedButton } from "@/components/ui-button"

import { ArrowRight, Sparkles, Zap, Shield } from "lucide-react"
import { Footer } from "@/components/footer"

// Import the correct background component
//import { AiCircuitBackground } from "@/components/ai-circuit-background"
import { Navbar } from "@/components/navbar"

export default function TryHindAIPage() {
  
  const models = [
    {
      id: "creative",
      name: "HindAI Creative Studio",
      description: "Unleash your creativity with AI-powered content generation",
      features: ["Content ideation", "Creative writing", "Design concepts"],
      icon: <img src="/favicon (1).ico" alt="Hind AI" className="h-5 w-5" />,
    },
  ]

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-background to-background/80">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/*<AiCircuitBackground />*/}
      </motion.div>
      </div>

      {/* Navbar with fade-in */}
      <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      >
      <Navbar />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container px-4 py-20 mx-auto mt-10">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative inline-block">
        <AnimatedText
          text="Try Hind AI"
          className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent"
          delay={0.2}
          speed={0.04}
        />
        <motion.div
          className="absolute -right-8 -top-8"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-6 h-6 text-primary" />
        </motion.div>
        </div>
        <motion.p
        className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        >
        Experience the power of our specialized AI model
        </motion.p>
      </motion.div>

      <div className="max-w-md mx-auto">
        <motion.div
        className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-xl overflow-hidden shadow-lg hover:shadow-primary/20 transition-all"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.02 }}
        >
        <div className="p-6">
          <motion.div
          className="flex items-center gap-2 mb-4"
          whileHover={{ x: 5 }}
          >
            <div className="p-2 bg-primary/10 rounded-full text-primary">
            <img src="/favicon (1).ico" alt="Hind AI" className="h-5 w-5" />
            </div>
          <h3 className="font-bold text-xl">HindAI Creative Studio</h3>
          </motion.div>

          <p className="text-muted-foreground mb-6">
          Unleash your creativity with AI-powered content generation
          </p>

          <motion.ul className="space-y-2 mb-6">
          {["Content ideation", "Creative writing", "Design concepts"].map((feature, i) => (
            <motion.li
            key={i}
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 + 0.6 }}
            >
            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="text-sm">{feature}</span>
            </motion.li>
          ))}
          </motion.ul>

          <div className="flex justify-center mt-8">
          <motion.a
            href="https://hindai.finsocial.tech/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <EnhancedButton className="group">
            Access Model
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </EnhancedButton>
          </motion.a>
          </div>
        </div>
        </motion.div>
      </div>
      </div>

      <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
      >
      <Footer />
      </motion.div>
    </div>
  )
}