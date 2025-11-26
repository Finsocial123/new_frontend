"use client"
import { ThreeDCard } from '@/components/3d-card';
import { AnimatedText } from '@/components/animated-text';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Globe, Users, IndianRupee, Lightbulb, BrainCircuit, Cpu, Sparkles, Network } from 'lucide-react';
import React, { useRef, useEffect } from 'react';

export default function CuttingEdge() {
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
    const backgroundOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.2, 0.6, 0.6, 0.2]);
    const scaleTransform = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1.05]);

    useEffect(() => {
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

    return (
        <section ref={containerRef} className="py-12 sm:py-16 bg-muted/30 relative overflow-hidden">
                {/* Enhanced Background with scroll effects */}
                <motion.div 
                    className="absolute inset-0 -z-10"
                    style={{ 
                        y: backgroundY,
                        opacity: backgroundOpacity,
                        scale: scaleTransform
                    }}
                >
                    {/* Dynamic gradient overlay */}
                    <motion.div 
                        className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-blue-500/10 to-indigo-500/10"
                        style={{
                            x: smoothMouseX,
                            y: smoothMouseY,
                        }}
                    />
                    
                    {/* Floating tech elements */}
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-3 h-3 rounded-full bg-primary/20"
                            style={{
                                left: `${15 + (i * 12)}%`,
                                top: `${20 + (i * 8)}%`,
                                x: useTransform(scrollYProgress, [0, 1], [0, Math.random() * 80 - 40]),
                                y: useTransform(scrollYProgress, [0, 1], [0, Math.random() * 80 - 40]),
                                opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
                                rotate: useTransform(scrollYProgress, [0, 1], [0, 360]),
                            }}
                        />
                    ))}
                </motion.div>

                <div className="container px-4 md:px-6 relative z-10">
                  <motion.div
                    className="mx-auto max-w-3xl text-center mb-8 sm:mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                  >
                    <AnimatedText
                      text="India's First Cutting-Edge AI Lab"
                      className="text-xl sm:text-2xl font-bold tracking-tighter md:text-4xl"
                      delay={0.2}
                      speed={0.04}
                    />
                    <p className="mt-4 text-sm sm:text-base text-muted-foreground md:text-lg">
                      Pioneering advanced AI research and development to solve complex problems
                    </p>
                  </motion.div>
        
                  <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
                    <ThreeDCard className="p-4 sm:p-6 rounded-xl bg-card border-2 border-primary/10 shadow-sm">
                      <motion.div
                        className="mb-4 rounded-full bg-primary/10 p-2 sm:p-3 w-fit"
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <Globe className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                      </motion.div>
                      <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">AI for 1.5 Billion People</h3>
                      <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                        Our mission is to bring advanced AI to every corner of India:
                      </p>
                      <ul className="space-y-2 text-sm sm:text-base">
                        <li className="flex items-start">
                          <Users className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                          <span>Multilingual Mastery: Supporting 15 Indian languages to ensure culturally relevant interactions.</span>
                        </li>
                        <li className="flex items-start">
                          <IndianRupee className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                          <span>Accessible Innovation: Tailored AI solutions that meet diverse socio-economic needs.</span>
                        </li>
                        <li className="flex items-start">
                          <Lightbulb className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                          <span>Empowering Communities: Democratizing technology for a smarter, inclusive future.</span>
                        </li>
                      </ul>
                    </ThreeDCard>
        
                    <ThreeDCard className="p-4 sm:p-6 rounded-xl bg-card border-2 border-primary/10 shadow-sm">
                      <motion.div
                        className="mb-4 rounded-full bg-primary/10 p-2 sm:p-3 w-fit"
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <BrainCircuit className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                      </motion.div>
                      <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Foundational Reasoning Model</h3>
                      <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
                        At the core of Hind AI is a groundbreaking reasoning model designed to:
                      </p>
                      <ul className="space-y-2 text-sm sm:text-base">
                        <li className="flex items-start">
                          <Cpu className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                          <span>Understand Complex Problems: Deliver human-like reasoning and adaptable solutions.</span>
                        </li>
                        <li className="flex items-start">
                          <Network className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                          <span>Innovate Continuously: Harness advanced neural architectures for unprecedented performance.</span>
                        </li>
                        <li className="flex items-start">
                          <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                          <span>Drive Transformation: Set new benchmarks in generative intelligence.</span>
                        </li>
                      </ul>
                    </ThreeDCard>
                  </div>
                </div>
              </section>
    );
}