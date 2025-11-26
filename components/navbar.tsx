"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Mic } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { ActiveLink } from "@/components/active-link"
import { usePathname } from "next/navigation"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  // Update the getHref function to properly handle all links
  const getHref = (item: string) => {
    if (item === "Careers") return "/careers"
    if (item === "Investor") return "/investor"
    if (item === "Products") return "/products"
    if (item === "Contact Us") return "/contact"
    if (item === "Try Hind AI") return "/try-hind-ai"
    if (item === "Voice") return "/voice-languages"
    if (item === "Home") return "/"

    // If we're on the home page, use hash navigation
    if (pathname === "/") {
      return `#${item.toLowerCase().replace(" ", "-")}`
    }

    // If we're on another page, navigate to home page with hash
    return `/#${item.toLowerCase().replace(" ", "-")}`
  }

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-6 lg:px-8 backdrop-blur-sm bg-background/80 border-b border-primary/10"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/">
            <motion.div
              className="flex items-center gap-3 text-xl font-bold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div className="relative h-10 w-10 bg-gradient-to-br from-background to-muted rounded-lg p-1 shadow-lg">
                                <Image src="/logo.png" alt="Finsocial AI Logo" fill sizes="40px" className="object-contain p-1" />
                                <motion.div className="absolute inset-0 rounded-lg border border-primary/30" animate={{ boxShadow: ["0 0 0px rgba(124, 58, 237, 0)", "0 0 8px rgba(124, 58, 237, 0.6)", "0 0 0px rgba(124, 58, 237, 0)"] }} transition={{ duration: 2, repeat: Infinity }} />
                              </motion.div>
                <motion.span
                  className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 font-extrabold tracking-wider"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  animate={{ 
                    textShadow: ["0 0 5px rgba(124, 58, 237, 0)", "0 0 10px rgba(124, 58, 237, 0.3)", "0 0 5px rgba(124, 58, 237, 0)"]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-[1.25em] leading-none">F</span>insocial
                </motion.span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {["Home", "Products", "Investor", "Careers", "Contact Us", "Try Hind AI"].map((item) => (
              <ActiveLink key={item} href={getHref(item)}>
                {item}
              </ActiveLink>
            ))}
            <ActiveLink href="/voice-languages" className="flex items-center gap-1">
              
              <div>Voice</div>
              
            </ActiveLink>
            <ThemeToggle />
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            className="block md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <div className="space-y-2">
              <motion.span
                className="block h-0.5 w-8 bg-foreground"
                animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 8 : 0 }}
              />
              <motion.span className="block h-0.5 w-8 bg-foreground" animate={{ opacity: isMenuOpen ? 0 : 1 }} />
              <motion.span
                className="block h-0.5 w-8 bg-foreground"
                animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -8 : 0 }}
              />
            </div>
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-background pt-24"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col items-center gap-6 p-8">
              {["Home", "Products", "Investor", "Careers", "Contact Us", "Try Hind AI"].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ActiveLink href={getHref(item)} className="text-xl" onClick={() => setIsMenuOpen(false)}>
                    {item}
                  </ActiveLink>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                <ActiveLink
                  href="/voice-languages"
                  className="flex items-center gap-2 text-xl"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div>Voice</div>
                
                  
                </ActiveLink>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                <ThemeToggle />
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

