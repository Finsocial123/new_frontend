import { EnhancedButton } from '@/components/ui-button';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { BrainCircuit, Link } from 'lucide-react';
import React, { useRef, useEffect } from 'react';

const Vision: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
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
    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const backgroundOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1, 1, 0.5]);
    const scaleTransform = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.02]);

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
        <>
        {/* Enhanced Vision statement with scroll effects */}
        <motion.div
        ref={containerRef}
        className="mt-16 md:mt-24 max-w-4xl mx-auto bg-card border-2 border-primary/10 rounded-xl p-6 sm:p-8 shadow-md relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ 
          y: backgroundY,
          opacity: backgroundOpacity,
          scale: scaleTransform
        }}
      >
        {/* Enhanced floating elements with mouse tracking */}
        <motion.div 
          className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"
          style={{
            x: smoothMouseX,
            y: smoothMouseY,
          }}
        />
        <motion.div 
          className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"
          style={{
            x: useTransform(smoothMouseX, [0, 1], [0, -0.5]),
            y: useTransform(smoothMouseY, [0, 1], [0, -0.5]),
          }}
        />

        {/* Dynamic gradient overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 rounded-xl"
          style={{
            x: useTransform(smoothMouseX, [0, 1], [0, 0.2]),
            y: useTransform(smoothMouseY, [0, 1], [0, 0.2]),
          }}
        />

        <div className="relative z-10">
          <BrainCircuit className="w-10 h-10 sm:w-12 sm:h-12 text-primary/40 mx-auto mb-4 sm:mb-6" />

          <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center">Our Vision</h2>

          <motion.div 
            className="relative mb-6 sm:mb-8 overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative animated background elements */}
            <motion.div 
              className="absolute -left-6 top-0 w-16 h-16 bg-primary/10 rounded-full blur-2xl"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
            
            <motion.div 
              className="absolute -right-6 bottom-0 w-20 h-20 bg-primary/10 rounded-full blur-2xl"
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
            
            <motion.div
              className="relative z-10 max-w-2xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground text-center leading-relaxed">
                We envision a world where <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent font-medium">generative AI</span> is not just a tool but a <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent font-medium">catalyst for transformative change</span>. Hind AI is built to <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent font-medium">elevate human potential</span>—enhancing learning, revolutionizing healthcare, driving sustainable solutions, and inspiring <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent font-medium">creative excellence</span> across every field.
              </p>
              
              {/* Animated underline */}
              <motion.div 
                className="h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 mx-auto mt-4 sm:mt-6"
                initial={{ width: "0%" }}
                whileInView={{ width: "70%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 1 }}
              />
            </motion.div>
            
            {/* Floating dots */}
            <motion.div 
              className="absolute left-1/4 top-1/4 w-2 h-2 rounded-full bg-primary/40"
              animate={{ 
                y: [-5, 5, -5], 
                opacity: [0.4, 0.7, 0.4] 
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                repeatType: "reverse" 
              }}
            />
            
            <motion.div 
              className="absolute right-1/4 bottom-1/4 w-2 h-2 rounded-full bg-primary/40"
              animate={{ 
                y: [5, -5, 5], 
                opacity: [0.4, 0.7, 0.4] 
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                repeatType: "reverse" 
              }}
            />
          </motion.div>

          <p className="text-center text-base sm:text-lg md:text-xl font-medium italic">
            "Our journey is just beginning, and we invite you to join us as we continue to shape the future of
            AI — together."
          </p>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        className="mt-12 md:mt-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative inline-block">
            {/* Animated background glow */}
            <motion.div
                className="absolute inset-0 bg-primary/20 rounded-full blur-lg"
                animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                }}
            />
            
            {/* Button with hover and tap animations */}
            {/* <motion.div
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <EnhancedButton 
                    size="lg" 
                    className="relative z-10 px-8 py-2.5 font-medium text-lg"
                    onClick={() => window.location.href = '/careers'}
                >
                   
                    Join Our Team
                </EnhancedButton>
            </motion.div> */}
            
            {/* Decorative particles */}
            <motion.div
                className="absolute top-1/2 -right-6 w-3 h-3 rounded-full bg-primary/30"
                animate={{ 
                    x: [0, 8, 0], 
                    y: [-5, 5, -5], 
                    opacity: [0.2, 0.6, 0.2] 
                }}
                transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                }}
            />
            
            <motion.div
                className="absolute -left-4 top-0 w-2 h-2 rounded-full bg-primary/20"
                animate={{ 
                    x: [-5, 5, -5], 
                    y: [0, -8, 0], 
                    opacity: [0.1, 0.4, 0.1] 
                }}
                transition={{ 
                    duration: 3.5, 
                    repeat: Infinity, 
                }}
            />
        </div>
      </motion.div>
    </>
    );
};


export default Vision;