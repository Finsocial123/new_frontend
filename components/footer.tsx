"use client"

import React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowUpRight,
} from "lucide-react"

const footerLinks = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "Investor", path: "/investor" },
  { name: "Careers", path: "/careers" },
  { name: "Contact Us", path: "/contact" },
  { name: "Try Hind AI", path: "/try-hind-ai" },
  { name: "Voice", path: "/voice-languages" },
]

const socialLinks = [
  { icon: <Facebook size={16} />, url: "https://facebook.com", label: "Facebook" },
  { icon: <Twitter size={16} />, url: "https://x.com/finsocialseo?s=11", label: "Twitter" },
  { icon: <Instagram size={16} />, url: "https://instagram.com", label: "Instagram" },
  { icon: <Linkedin size={16} />, url: "https://www.linkedin.com/company/finsocial-digital", label: "LinkedIn" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
}

export function Footer() {
  return (
    <footer className="relative border-t border-primary/10 py-10 sm:py-14 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-muted/50 to-muted/90 backdrop-blur-sm z-0" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-primary/10 to-transparent" />

      <motion.div className="absolute -top-16 -left-16 w-48 h-48 bg-primary/10 rounded-full blur-3xl opacity-60" animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.7, 0.5] }} transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }} />
      <motion.div className="absolute -bottom-24 -right-24 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-60" animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.6, 0.5] }} transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }} />

      <div className="container relative z-10 px-4 md:px-6 max-w-7xl mx-auto">
        <motion.div className="grid grid-cols-1 md:grid-cols-12 gap-6" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.div className="md:col-span-5" variants={itemVariants}>
            <Link href="/" passHref>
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
            <p className="text-sm text-muted-foreground mb-3 max-w-md pl-4 leading-relaxed relative">
              <span className="absolute -left-3 top-0 w-1 h-full bg-gradient-to-b from-primary/60 via-primary/30 to-transparent rounded-full" />
              Powering the Future of Generative Intelligence
            </p>

            <div className="flex space-x-3 mt-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-background to-muted text-muted-foreground hover:text-primary transition-colors border border-border shadow-md relative"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  {social.icon}
                  <motion.span
                    className="absolute inset-0 rounded-full bg-primary/15 -z-10"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div className="md:col-span-3" variants={itemVariants}>
            <h3 className="text-base font-semibold relative mb-3 inline-block">
              Quick Links
              <span className="absolute -bottom-1 left-0 w-20 h-1 bg-gradient-to-r from-primary to-primary/30 rounded-full" />
              <span className="absolute -bottom-1 left-0 w-14 h-1 bg-primary/50 rounded-full blur-sm" />
            </h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 relative">
              <span className="absolute -left-3 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-border to-transparent" />
              {footerLinks.map((item) => (
                <motion.div key={item.name} variants={itemVariants}>
                  <Link href={item.path}>
                    <motion.div
                      className="text-sm text-muted-foreground cursor-pointer hover:text-primary transition-colors relative group flex items-center"
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.span
                        className="absolute -left-3 w-1.5 h-1.5 rounded-full bg-primary/80 opacity-0"
                        initial={{ opacity: 0, scale: 0 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                      <span>{item.name}</span>
                      <motion.span
                        initial={{ width: 0, opacity: 0 }}
                        whileHover={{ width: "auto", opacity: 1 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <ArrowUpRight size={12} className="ml-1 inline-block" />
                      </motion.span>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="md:col-span-4 flex flex-col items-center md:items-end justify-center" variants={itemVariants}>
            <motion.div className="relative px-6 py-4 rounded-xl bg-gradient-to-br from-background/80 to-muted/50 backdrop-blur-sm border border-border/50 shadow-lg">
              <div className="text-center md:text-right">
                <div className="text-base font-medium mb-0">© 2025 Finsocial.</div>
                <div className="text-xs text-muted-foreground">All rights reserved.</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent my-6 opacity-70" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.5 }} />
        <motion.div className="text-center text-xs text-muted-foreground/70 pb-2" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}>
          Transforming AI through technology and innovation
        </motion.div>
      </div>
    </footer>
  )
}
