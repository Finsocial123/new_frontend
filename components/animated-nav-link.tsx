"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState } from "react"
import Link from "next/link"

interface AnimatedNavLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
  active?: boolean
}

export function AnimatedNavLink({ href, children, className = "", onClick, active = false }: AnimatedNavLinkProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="relative"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link
        href={href}
        className={`relative text-sm font-medium ${
          active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
        } transition-colors ${className}`}
        onClick={onClick}
      >
        <span className="relative z-10">{children}</span>
        {(active || isHovered) && (
          <motion.span
            className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/80 via-primary to-primary/80"
            layoutId="navunderline"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </Link>
      <motion.div
        className="absolute -inset-3 -z-10 rounded-lg bg-primary/5 opacity-0"
        animate={{ opacity: isHovered || active ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  )
}

