"use client";
import { AnimatedText } from '@/components/animated-text';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Rocket, Target, TrendingUp, Globe, Users, Award, Sparkles, Clock, Lightbulb, Mic, MicOff, Video, VideoOff, Phone } from 'lucide-react';
import React, { useRef, useEffect } from 'react';
import Vision from './Vision';
import Image from 'next/image';

const AboutUs = () => {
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
    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const backgroundOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 0.8, 0.8, 0.3]);
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
    const scaleTransform = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1]);
    const atomRotation = useTransform(scrollYProgress, [0, 1], [0, 360]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                mouseX.set((e.clientX - rect.left - rect.width / 2) / 20);
                mouseY.set((e.clientY - rect.top - rect.height / 2) / 20);
            }
        };

        const container = containerRef.current;
        if (container) {
            container.addEventListener('mousemove', handleMouseMove);
            return () => container.removeEventListener('mousemove', handleMouseMove);
        }
    }, [mouseX, mouseY]);

    return (
        <section ref={containerRef} id="about" className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
            {/* Semi-transparent overlay to make content readable over galaxy background */}
            <div className="absolute inset-0 bg-white backdrop-blur-sm" />

            {/* Container Box */}
            <div className="container mx-auto px-6">
                <motion.div 
                    className="max-w-7xl mx-auto bg-white rounded-2xl border border-gray-800/50 shadow-2xl overflow-hidden"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    {/* Grid pattern overlay */}
                    <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0" style={{
                            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                            backgroundSize: '50px 50px'
                        }} />
                    </div>
                    
                    <div className="flex min-h-[600px] relative z-10">
                        {/* Left Sidebar */}
                        <motion.div 
                            className="w-80 bg-white border-r border-gray-800 p-6 flex flex-col"
                            initial={{ x: -50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            {/* FinSocial Logo */}
                            <motion.div 
                                className="mb-6"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="relative w-8 h-8">
                                        <Image
                                            src="/logo.png"
                                            alt="FinSocial Logo"
                                            width={32}
                                            height={32}
                                            className="rounded-full"
                                        />
                                    </div>
                                    <h1 className="text-xl font-bold text-white">FinSocial</h1>
                                </div>
                            </motion.div>
                            {/* Table of Contents */}
                            <div className="mb-6">
                                <motion.h3 
                                    className="text-sm font-semibold text-gray-300 mb-4"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    Table of content
                                </motion.h3>

                                <nav className="space-y-3">
                                    {['Products', 'Investors', 'Careers', 'HindAI [coming Soon]', 'Contact us'].map((item, index) => (
                                        <motion.a
                                            key={item}
                                            href={`#${item.toLowerCase().replace(' ', '-')}`}
                                            className="block text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.4 + index * 0.1 }}
                                            whileHover={{ x: 5 }}
                                        >
                                            {item}
                                        </motion.a>
                                    ))}
                                </nav>
                            </div>

                            {/* Duplicate Table of content */}
                            <div className="mb-8">
                                <motion.h3 
                                    className="text-sm font-semibold text-gray-300 mb-4"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    Table of content
                                </motion.h3>

                                <nav className="space-y-3">
                                    {['Products', 'Investors', 'Careers', 'HindAI [coming Soon]', 'Contact us'].map((item, index) => (
                                        <motion.a
                                            key={`duplicate-${item}`}
                                            href={`#${item.toLowerCase().replace(' ', '-')}`}
                                            className="block text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.7 + index * 0.1 }}
                                            whileHover={{ x: 5 }}
                                        >
                                            {item}
                                        </motion.a>
                                    ))}
                                </nav>
                            </div>

                            {/* Newsletter Signup */}
                            <motion.div 
                                className="mt-auto"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                            >
                                <h3 className="text-sm font-semibold text-white mb-3">Sign up for Newsletter</h3>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="flex-1 bg-transparent border-b border-gray-600 pb-1 text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors text-sm"
                                    />
                                    <motion.button
                                        className="flex items-center gap-2 text-white"
                                        whileHover={{ x: 3 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                    >
                                        <div className="w-1.5 h-1.5 bg-white rounded-full" />
                                        <span className="text-xs">Signup</span>
                                    </motion.button>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Center Content */}
                        <div className="flex-1 flex flex-col items-center justify-center p-8">
                            <motion.div 
                                className="text-center"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1, delay: 0.5 }}
                            >
                                {/* Innovation Atom Design */}
                                <div className="relative w-64 h-64 mx-auto mb-6">
                                    {/* Central core */}
                                    <motion.div
                                        className="absolute inset-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 bg-blue-500 rounded-full shadow-lg"
                                        animate={{
                                            boxShadow: [
                                                "0 0 15px rgba(59, 130, 246, 0.5)",
                                                "0 0 30px rgba(59, 130, 246, 0.8)",
                                                "0 0 15px rgba(59, 130, 246, 0.5)"
                                            ]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />

                                    {/* Orbital rings */}
                                    {[...Array(3)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="absolute inset-0 border-2 border-blue-400/30 rounded-full"
                                            style={{
                                                width: `${(i + 1) * 80}px`,
                                                height: `${(i + 1) * 40}px`,
                                                left: '50%',
                                                top: '50%',
                                                transform: 'translate(-50%, -50%)',
                                                rotate: `${i * 60}deg`,
                                            }}
                                            animate={{ rotate: `${i * 60 + 360}deg` }}
                                            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear" }}
                                        />
                                    ))}

                                    {/* Orbiting particles */}
                                    {[...Array(6)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="absolute w-1.5 h-1.5 bg-blue-300 rounded-full"
                                            style={{
                                                left: '50%',
                                                top: '50%',
                                            }}
                                            animate={{
                                                rotate: 360,
                                                x: Math.cos((i * Math.PI) / 3) * (60 + i * 15),
                                                y: Math.sin((i * Math.PI) / 3) * (30 + i * 8),
                                            }}
                                            transition={{ duration: 6 + i, repeat: Infinity, ease: "linear" }}
                                        />
                                    ))}
                                </div>

                                <motion.h1 
                                    className="text-4xl font-bold text-white mb-4"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1 }}
                                >
                                    Innovation
                                </motion.h1>

                                <motion.p 
                                    className="text-lg text-gray-300 max-w-md mx-auto"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.2 }}
                                >
                                    Seamlessly processing text, images, audios and structured data for comprehensive analysis.
                                </motion.p>
                            </motion.div>
                        </div>

                        {/* Right Sidebar - AI Assistant */}
                        <motion.div 
                            className="w-80 bg-black/80 border-l border-gray-800 p-6"
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        >
                            {/* AI Assistant Widget */}
                            <motion.div 
                                className="bg-gray-900/50 rounded-2xl p-4 border border-gray-700/50"
                                whileHover={{ y: -2 }}
                                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                                        <Sparkles className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">Ai video Assistant</h3>
                                        <p className="text-xs text-gray-400">Type or talk to me in real - time</p>
                                    </div>
                                </div>

                                {/* Video call interface */}
                                <div className="bg-black/50 rounded-xl p-4 mb-4 min-h-[120px] flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
                                            <Users className="w-6 h-6 text-white" />
                                        </div>
                                        <p className="text-gray-400 text-xs">AI Assistant Ready</p>
                                    </div>
                                </div>

                                {/* Control buttons */}
                                <div className="flex justify-center gap-3 mb-4">
                                    <motion.button 
                                        className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <Mic className="w-4 h-4 text-white" />
                                    </motion.button>
                                    <motion.button 
                                        className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <Video className="w-4 h-4 text-white" />
                                    </motion.button>
                                    <motion.button 
                                        className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <Phone className="w-4 h-4 text-white" />
                                    </motion.button>
                                </div>

                                {/* Chat interface */}
                                <div className="space-y-2 mb-4">
                                    <motion.div 
                                        className="bg-gray-800/50 rounded-lg p-2"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 1.5 }}
                                    >
                                        <p className="text-white text-xs">Hello 👋</p>
                                    </motion.div>
                                    <motion.div 
                                        className="bg-blue-600 rounded-lg p-2 ml-6"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 1.7 }}
                                    >
                                        <p className="text-white text-xs">Hi, I need help</p>
                                    </motion.div>
                                    <motion.div 
                                        className="bg-gray-800/50 rounded-lg p-2"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 1.9 }}
                                    >
                                        <p className="text-white text-xs">Sure!</p>
                                    </motion.div>
                                </div>

                                {/* Input field */}
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Type your text...."
                                        className="flex-1 px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors text-xs"
                                    />
                                    <motion.button
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <Mic className="w-3 h-3 text-white" />
                                    </motion.button>
                                </div>
                            </motion.div>

                            {/* Language selector */}
                            <motion.div 
                                className="mt-4 flex justify-end"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 2 }}
                            >
                                <div className="flex items-center gap-2 bg-gray-800/50 rounded-lg px-3 py-2">
                                    <Globe className="w-3 h-3 text-gray-400" />
                                    <span className="text-white text-xs">English</span>
                                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
};

export default AboutUs;