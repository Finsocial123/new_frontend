import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FirstPoint from "./components/FirstPoint";
import SecondPoint from "./components/SecondPoint";
import ThirdPoint from "./components/ThirdPoint";

const GalaxyScene = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"], // Changed to start when section enters viewport
  });

  // Store window height in state to avoid SSR errors
  const [windowHeight, setWindowHeight] = useState(800);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setWindowHeight(window.innerHeight);
    }
  }, []);

  /** --------------------------
   * Section transitions
   * -------------------------- */
  // First section: starts in view, slides up completely
  const section1Y = useTransform(scrollYProgress, [0, 0.33], [0, -windowHeight]);

  // Second section: slides in from bottom, visible middle, slides up
  const section2Y = useTransform(scrollYProgress, [0, 0.33, 0.66], [windowHeight, 0, -windowHeight]);

  // Third section: slides in from bottom, stays visible
  const section3Y = useTransform(scrollYProgress, [0.33, 0.66], [windowHeight, 0]);

  /** --------------------------
   * Background image parallax (zoom out = move backward)
   * -------------------------- */
  const imageTranslateY = useTransform(scrollYProgress, [0, 1], [0, 150]); 
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [2.0, 1.4]); // faster zoom out in first 50%

  return (
    <div ref={containerRef} className="relative h-[600vh]">
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen overflow-hidden bg-black">
        
        {/* Background image with zoom-out parallax */}
        <div className="absolute inset-0 w-full h-full overflow-hidden" style={{ zIndex: 0 }}>
          <motion.img
            src="/buildingimage.jpg"  // Replace with your image path
            alt="Galaxy background"
            className="w-full h-full object-cover"
            style={{
              y: imageTranslateY,
              scale: imageScale,
            }}
          />
        </div>
        
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        
        {/* First Section */}
        <motion.div
          style={{ y: section1Y }}
          className="absolute inset-0 w-full h-full z-20"
        >
          <FirstPoint />
        </motion.div>

        {/* Second Section */}
        <motion.div
          style={{ y: section2Y }}
          className="absolute inset-0 w-full h-full z-20"
        >
          <SecondPoint />
        </motion.div>

        {/* Third Section */}
        <motion.div
          style={{ y: section3Y }}
          className="absolute inset-0 w-full h-full z-20"
        >
          <ThirdPoint />
        </motion.div>
      </div>
    </div>
  );
};

export default GalaxyScene;
