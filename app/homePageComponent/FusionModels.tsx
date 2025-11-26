import { AnimatedText } from '@/components/animated-text';
import { ParallaxSection } from '@/components/parallax-section';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { GitMerge, Sparkles, BrainCircuit, Globe, Users, Award } from 'lucide-react';
import React, { useRef, useEffect } from 'react';

const FusionModels: React.FC = () => {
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
    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const backgroundOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 0.7, 0.7, 0.3]);
    const rotateTransform = useTransform(scrollYProgress, [0, 1], [0, 5]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                mouseX.set((e.clientX - rect.left - rect.width / 2) / 30);
                mouseY.set((e.clientY - rect.top - rect.height / 2) / 30);
            }
        };

        const container = containerRef.current;
        if (container) {
            container.addEventListener('mousemove', handleMouseMove);
            return () => container.removeEventListener('mousemove', handleMouseMove);
        }
    }, [mouseX, mouseY]);

    return (
        <ParallaxSection speed={0.1} direction="up">
        <section ref={containerRef} className="py-12 sm:py-20 md:py-24 lg:py-32 relative overflow-hidden">
          {/* Enhanced Background with scroll effects */}
          <motion.div 
            className="absolute inset-0 -z-10"
            style={{ 
                y: backgroundY,
                opacity: backgroundOpacity,
                rotate: rotateTransform
            }}
          >
            {/* Dynamic fusion gradient */}
            <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10"
                style={{
                    x: smoothMouseX,
                    y: smoothMouseY,
                }}
            />
            
            {/* Fusion particles */}
            {[...Array(10)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-emerald-400/40"
                    style={{
                        left: `${10 + (i * 8)}%`,
                        top: `${15 + (i * 7)}%`,
                        x: useTransform(scrollYProgress, [0, 1], [0, Math.random() * 120 - 60]),
                        y: useTransform(scrollYProgress, [0, 1], [0, Math.random() * 120 - 60]),
                        opacity: useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]),
                        scale: useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 2]),
                    }}
                />
            ))}
          </motion.div>

          <div className="container px-4 md:px-6 relative z-10">
            <motion.div
              className="mx-auto max-w-3xl text-center mb-10 sm:mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <AnimatedText
                text="Advanced Fusion Models"
                className="text-2xl sm:text-3xl font-bold tracking-tighter md:text-4xl"
                delay={0.2}
                speed={0.04}
              />
              <p className="mt-4 text-sm sm:text-base text-muted-foreground md:text-lg">
                Creating state-of-the-art schema of thought reasoning models through innovative fusion techniques
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
              <motion.div
                className="group relative rounded-xl border-2 border-primary/10 bg-card p-4 sm:p-6 shadow-sm transition-all hover:shadow-md overflow-hidden subtle-glow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Animated border effect */}
                <motion.div
                  className="absolute inset-0 rounded-xl pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.div
                    className="absolute -inset-1 rounded-xl bg-gradient-to-r from-blue-500/0 via-blue-500/70 to-blue-500/0 opacity-0 blur-md group-hover:opacity-100 transition-opacity duration-500"
                    animate={{
                      backgroundPosition: ["200% 0", "-200% 0"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "mirror",
                    }}
                  />
                  <div className="absolute inset-px rounded-xl bg-card" />
                </motion.div>

                <div className="relative z-10">
                  <motion.div 
                    className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4"
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <motion.div 
                      className="rounded-full bg-primary/10 p-2 sm:p-3"
                      whileHover={{ rotate: 15 }}
                      transition={{ type: "spring", stiffness: 300, damping: 10 }}
                    >
                      <GitMerge className="h-4 w-4 sm:h-6 sm:w-6 text-primary" />
                    </motion.div>
                    <h3 className="text-lg sm:text-xl font-bold">Fused LLaMA 70B</h3>
                  </motion.div>

                  <div className="mb-4 sm:mb-6">
                    <motion.span 
                      className="inline-flex items-center rounded-full bg-green-500/10 px-2 py-0.5 text-xs font-medium text-green-500"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      Advanced Generative Reasoning
                    </motion.span>
                  </div>

                  <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                    Utilizing proprietary fusion techniques, our enhanced LLaMA 70B model excels in advanced reasoning capabilities across diverse domains.
                  </p>

                  <motion.div 
                    className="space-y-3 mb-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ staggerChildren: 0.2, delayChildren: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <motion.div 
                      className="p-3 bg-primary/5 rounded-lg"
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      whileHover={{ y: -2 }}
                      viewport={{ once: true }}
                    >
                      <h4 className="font-medium text-sm mb-1 flex items-center">
                        <Sparkles className="h-4 w-4 mr-2 text-primary" /> Deep Insight Generation
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Integrating diverse data sources for robust, comprehensive reasoning.
                      </p>
                    </motion.div>
                    
                    <motion.div 
                      className="p-3 bg-primary/5 rounded-lg"
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      whileHover={{ y: -2 }}
                      viewport={{ once: true }}
                    >
                      <h4 className="font-medium text-sm mb-1 flex items-center">
                        <BrainCircuit className="h-4 w-4 mr-2 text-primary" /> Adaptive Problem Solving
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Overcoming complex challenges with intuitive intelligence.
                      </p>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                className="group relative rounded-xl border-2 border-primary/10 bg-card p-4 sm:p-6 shadow-sm transition-all hover:shadow-md overflow-hidden subtle-glow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ y: -5 }}
              >
                {/* Animated border effect */}
                <motion.div
                  className="absolute inset-0 rounded-xl pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.div
                    className="absolute -inset-1 rounded-xl bg-gradient-to-r from-blue-500/0 via-blue-500/70 to-blue-500/0 opacity-0 blur-md group-hover:opacity-100 transition-opacity duration-500"
                    animate={{
                      backgroundPosition: ["200% 0", "-200% 0"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "mirror",
                    }}
                  />
                  <div className="absolute inset-px rounded-xl bg-card" />
                </motion.div>

                <div className="relative z-10">
                  <motion.div 
                    className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4"
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <motion.div 
                      className="rounded-full bg-primary/10 p-2 sm:p-3"
                      whileHover={{ rotate: 15 }}
                      transition={{ type: "spring", stiffness: 300, damping: 10 }}
                    >
                      <Globe className="h-4 w-4 sm:h-6 sm:w-6 text-primary" />
                    </motion.div>
                    <h3 className="text-lg sm:text-xl font-bold">Fused Qwen 32B</h3>
                  </motion.div>

                  <div className="mb-4 sm:mb-6">
                    <motion.span 
                      className="inline-flex items-center rounded-full bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-500"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      Multilingual Generative Excellence
                    </motion.span>
                  </div>

                  <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                    Optimized for India's linguistic diversity, delivering superior generative outputs across varied contexts.
                  </p>

                  <motion.div 
                    className="space-y-3 mb-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ staggerChildren: 0.2, delayChildren: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <motion.div 
                      className="p-3 bg-primary/5 rounded-lg"
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      whileHover={{ y: -2 }}
                      viewport={{ once: true }}
                    >
                      <h4 className="font-medium text-sm mb-1 flex items-center">
                        <Users className="h-4 w-4 mr-2 text-primary" /> Cultural Context Awareness
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Tailored to resonate with local languages and cultural nuances.
                      </p>
                    </motion.div>
                    
                    <motion.div 
                      className="p-3 bg-primary/5 rounded-lg"
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      whileHover={{ y: -2 }}
                      viewport={{ once: true }}
                    >
                      <h4 className="font-medium text-sm mb-1 flex items-center">
                        <Award className="h-4 w-4 mr-2 text-primary" /> Precision and Clarity
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Delivering superior generative outputs across varied contexts.
                      </p>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </ParallaxSection>
    );
};

export default FusionModels;