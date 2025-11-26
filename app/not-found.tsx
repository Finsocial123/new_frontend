"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { EnhancedButton } from "@/components/ui-button"

export default function NotFound() {
  return (
    <div className="min-h-screen pt-20 bg-background">
      <Navbar />
      
      <section className="container py-24 md:py-32 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl px-4"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
            Page Not Found
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12">
            Sorry, we couldn't find the page you're looking for.
          </p>
          
          <Link href="/">
            <EnhancedButton size="lg" className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Return Home
            </EnhancedButton>
          </Link>
        </motion.div>
      </section>
      
      <Footer />
    </div>
  )
}