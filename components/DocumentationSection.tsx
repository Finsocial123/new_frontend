"use client";

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import Pentagon from './Hexagon'; // Correctly import Pentagon
import {
  FaGavel,
  FaUniversity,
  FaBalanceScale,
  FaBook
} from 'react-icons/fa';

const DocumentationSection = () => {
  // 1. Move the tiltRef here
  const tiltRef = useRef(null);

  // 2. Move the tilt useEffect here
  useEffect(() => {
    const tiltElement = tiltRef.current;
    if (!tiltElement) return;

    const handleMouseMove = (e) => {
      // We'll attach the listener to the tilt element itself
      // to avoid conflicts with the main page.
      const { clientX, clientY, currentTarget } = e;
      const { left, top, width, height } = currentTarget.getBoundingClientRect();
      
      const x = clientX - left;
      const y = clientY - top;

      const xPercent = (x / width) - 0.5;
      const yPercent = (y / height) - 0.5;

      const maxRotate = 4;
      const rotateY = xPercent * maxRotate;
      const rotateX = -yPercent * maxRotate;

      gsap.to(tiltElement, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(tiltElement, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.7,
        ease: "power2.out",
      });
    };
    
    // Attach listeners directly to the tilt element
    tiltElement.addEventListener('mousemove', handleMouseMove);
    tiltElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      // Cleanup listeners
      if (tiltElement) {
        tiltElement.removeEventListener('mousemove', handleMouseMove);
        tiltElement.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []); // Empty array ensures this runs once when this component mounts

  // 3. This is the JSX from your sections[3].content
  return (
    <main
      className="flex flex-col items-center justify-center"
      style={{ perspective: '1500px' }} // Sets up the 3D space
    >
      <div
        ref={tiltRef} // Attach the ref here
        className="relative w-[800px] h-[500px] bg-white/5 border border-white/20 rounded-2xl shadow-xl"
        style={{
          transformStyle: 'preserve-d',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="relative w-full h-full">
          {/* Central Column */}
          <Pentagon
            label="Requirements"
            className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-36"
          />
          <Pentagon
            icon={FaUniversity}
            className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          />
          <Pentagon // The empty one
            className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-36"
          />
          {/* Left "Column" */}
          <Pentagon
            icon={FaGavel}
            label="Law"
            className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -ml-44 -mt-16"
          />
          <Pentagon
            icon={FaBook}
            label="Standards"
            className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -ml-44 mt-16"
          />
          {/* Right "Column" */}
          <Pentagon
            icon={FaBalanceScale}
            className="top-1/t-1/2 -translate-x-1/2 -translate-y-1/2 ml-44 -mt-16"
          />
          <Pentagon
            label="Rules"
            className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ml-44 mt-16"
          />
        </div>
      </div>
    </main>
  );
};

export default DocumentationSection;