"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  splitBy?: "word" | "char" | "line";
  stagger?: number;
  threshold?: number;
  animation?: "slideUp" | "fadeIn" | "slideLeft" | "slideRight" | "scale";
}

export function ScrollRevealText({
  text,
  className = "",
  delay = 0,
  duration = 0.8,
  splitBy = "word",
  stagger = 0.1,
  threshold = 0.5,
  animation = "slideUp",
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "start 0.3"],
  });

  // Transform scroll progress to reveal progress
  const revealProgress = useTransform(
    scrollYProgress,
    [0, threshold],
    [0, 1]
  );

  useEffect(() => {
    const unsubscribe = revealProgress.on("change", (latest) => {
      if (latest > 0.1 && !isInView) {
        setIsInView(true);
      }
    });

    return () => unsubscribe();
  }, [revealProgress, isInView]);

  // Split text based on splitBy option
  const getTextElements = () => {
    switch (splitBy) {
      case "word":
        return text.split(" ").map((word, index) => ({ content: word, index, isSpace: false }));
      case "char":
        return text.split("").map((char, index) => ({ content: char, index, isSpace: char === " " }));
      case "line":
        return text.split("\n").map((line, index) => ({ content: line, index, isSpace: false }));
      default:
        return text.split(" ").map((word, index) => ({ content: word, index, isSpace: false }));
    }
  };

  const textElements = getTextElements();

  // Animation variants based on animation type
  const getAnimationVariants = () => {
    const baseTransition = {
      duration,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    };

    switch (animation) {
      case "slideUp":
        return {
          hidden: { y: 50, opacity: 0 },
          visible: { y: 0, opacity: 1, transition: baseTransition },
        };
      case "fadeIn":
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: baseTransition },
        };
      case "slideLeft":
        return {
          hidden: { x: 50, opacity: 0 },
          visible: { x: 0, opacity: 1, transition: baseTransition },
        };
      case "slideRight":
        return {
          hidden: { x: -50, opacity: 0 },
          visible: { x: 0, opacity: 1, transition: baseTransition },
        };
      case "scale":
        return {
          hidden: { scale: 0.8, opacity: 0 },
          visible: { scale: 1, opacity: 1, transition: baseTransition },
        };
      default:
        return {
          hidden: { y: 50, opacity: 0 },
          visible: { y: 0, opacity: 1, transition: baseTransition },
        };
    }
  };

  const variants = getAnimationVariants();

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div 
        className={`${splitBy === "line" ? "space-y-2" : "flex flex-wrap"} ${splitBy === "word" ? "gap-x-1" : ""}`}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {textElements.map((element, index) => (
          <motion.span
            key={index}
            variants={variants}
            className={`inline-block ${element.isSpace ? "w-2" : ""} ${splitBy === "line" ? "block" : ""}`}
            style={{
              transformOrigin: "bottom",
            }}
          >
            {element.content}
            {splitBy === "word" && index < textElements.length - 1 && !element.isSpace ? " " : ""}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}

// Paragraph reveal component for longer text blocks
export function ScrollRevealParagraph({
  children,
  className = "",
  delay = 0,
  stagger = 0.1,
  animation = "slideUp",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  animation?: "slideUp" | "fadeIn" | "slideLeft" | "slideRight";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "start 0.3"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest > 0.1 && !isInView) {
        setIsInView(true);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, isInView]);

  const getVariants = () => {
    switch (animation) {
      case "slideUp":
        return {
          hidden: { y: 30, opacity: 0 },
          visible: { y: 0, opacity: 1 },
        };
      case "fadeIn":
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        };
      case "slideLeft":
        return {
          hidden: { x: 30, opacity: 0 },
          visible: { x: 0, opacity: 1 },
        };
      case "slideRight":
        return {
          hidden: { x: -30, opacity: 0 },
          visible: { x: 0, opacity: 1 },
        };
      default:
        return {
          hidden: { y: 30, opacity: 0 },
          visible: { y: 0, opacity: 1 },
        };
    }
  };

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        variants={getVariants()}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94] as const,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
