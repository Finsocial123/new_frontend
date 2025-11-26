// "use client";

// import { useState, useEffect } from 'react';
// import GalaxyScene from "@/app/GalaxyScene";
// import { VerticalStripReveal } from "@/components/VerticalStripReveal";
// import { useScroll } from 'framer-motion';

// export default function MainScene() {
//   const [showGalaxy, setShowGalaxy] = useState(false);
//   const { scrollYProgress } = useScroll();
  
//   // Listen to scroll position to trigger the galaxy reveal
//   useEffect(() => {
//     // Handle scroll progress from Framer Motion
//     const unsubscribe = scrollYProgress.onChange(value => {
//       // Show the galaxy immediately on any scroll
//       if (value > 0 && !showGalaxy) {
//         setShowGalaxy(true);
//       }
//     });
    
//     // Set up a direct scroll event listener to catch even the smallest scroll
//     const handleScroll = () => {
//       if (!showGalaxy) {
//         setShowGalaxy(true);
//       }
//     };
    
//     window.addEventListener('scroll', handleScroll, { passive: true });
    
//     return () => {
//       unsubscribe();
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, [scrollYProgress, showGalaxy]);

//   return (
//     <>
//       {/* Galaxy Background - revealed after strips move away */}
//       {showGalaxy && <GalaxyScene />}

//       {/* Vertical strips with video background that slide away on scroll */}
//       <VerticalStripReveal 
//         numStrips={8} 
//         text="FINSOCIAL" 
//         videoSrc="/AI.mp4"
//         useVideo={true}
//         backgroundImage="/landscape.jpg" // Fallback image
//       />
      
//       {/* Scrollable content to enable scroll effect */}
//       <div className="relative z-60">
//         <div className="h-screen"></div>
//         <div className="h-screen"></div>
//         <div className="h-screen"></div>
//         <div className="h-screen"></div>
//       </div>
//     </>
//   );
// }