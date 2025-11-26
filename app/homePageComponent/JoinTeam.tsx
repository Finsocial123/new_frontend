"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function JoinTeam() {
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Cursor tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  // Scroll-based transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.4, 0.8, 0.8, 0.4]);
  
  // Pre-generate particle transforms to avoid hooks in map
  const particleTransforms = Array.from({ length: 50 }, (_, i) => ({
    x: useTransform(scrollYProgress, [0, 1], [0, Math.random() * 100 - 50]),
    y: useTransform(scrollYProgress, [0, 1], [0, Math.random() * 100 - 50]),
  }));
  
  // This ensures window is only accessed after component mounts in the browser
  useEffect(() => {
    setIsMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left - rect.width / 2) / 25);
        mouseY.set((e.clientY - rect.top - rect.height / 2) / 25);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, [mouseX, mouseY]);

  // Generate positions for particles
  const getRandomPosition = () => {
    // Only use window dimensions if component is mounted in browser
    if (typeof window !== "undefined") {
      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight
      };
    }
    // Default fallback values for server-side rendering
    return {
      x: Math.random() * 1000,
      y: Math.random() * 800
    };
  };

  return (
    <section ref={containerRef} className="py-24 relative overflow-hidden">
      {/* Enhanced Background with scroll effects */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ 
          y: backgroundY,
          opacity: backgroundOpacity
        }}
      >
        {/* Dynamic gradient overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-red-500/10 to-pink-500/10"
          style={{
            x: smoothMouseX,
            y: smoothMouseY,
          }}
        />
        
        {/* Enhanced particle system */}
        <div className="absolute inset-0 z-0">
        {/* Only render particles when in browser */}
        {isMounted && Array.from({ length: 50 }).map((_, i) => {
          const position = getRandomPosition();
          
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-primary/60"
              initial={{
                x: position.x,
                y: position.y,
                scale: 0,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
              }}
              style={{
                x: particleTransforms[i]?.x,
                y: particleTransforms[i]?.y,
              }}
              transition={{
                duration: Math.random() * 5 + 3,
                repeat: Infinity,
                repeatType: "loop",
                delay: Math.random() * 5,
              }}
            />
          );
        })}
        </div>
      </motion.div>
      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Join Our Team
          </motion.h2>
          <motion.p
            className="text-muted-foreground mb-8 text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We're looking for passionate individuals to join our mission of transforming financial services with AI.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="/careers">
              <Button size="lg" className="gap-2 group">
                View Open Positions
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
