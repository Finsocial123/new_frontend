// "use client";
// import { useEffect } from "react";

// const LoadingScreen = ({ visible }: { visible: boolean }) => {
//   useEffect(() => {
//     const overlay = document.getElementById("overlay");

//     if (overlay) {
//       overlay.classList.add("no-scroll");
//     }

//     return () => {
//       if (overlay) {
//         overlay.classList.remove("no-scroll");
//       }
//     };
//   }, []);

//   return (
//     <div
//       className={`grid place-items-center bg-black fixed w-screen h-screen z-[100] transition-opacity duration-5000
//       ${!visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
//     >
//       <h1 id="loadingText" className="text-white">
//         WELCOME TO FINSOCIAL
//       </h1>
//     </div>
//   );
// };

// export default LoadingScreen;

"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface LoadingScreenProps {
  visible: boolean;
}

const LoadingScreen = ({ visible }: LoadingScreenProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;

    // Lock scrolling while loading screen is visible
    const overlayElement = document.getElementById("overlay");
    if (overlayElement) overlayElement.classList.add("no-scroll");

    // Animate opacity with GSAP
    if (overlay) {
      if (!visible) {
        // Fade in the overlay (fully visible)
        gsap.to(overlay, { opacity: 1, duration: 2, pointerEvents: "auto" });
      } else {
        // Fade out the overlay
        gsap.to(overlay, {
          opacity: 0,
          duration: 2,
          pointerEvents: "none",
          onComplete: () => {
            if (overlayElement) overlayElement.classList.remove("no-scroll");
          },
        });
      }
    }

    return () => {
      if (overlayElement) overlayElement.classList.remove("no-scroll");
    };
  }, [visible]);

  return (
    <div
      ref={overlayRef}
      className="grid place-items-center bg-black fixed w-screen h-screen z-[100]"
    >
      <h1 id="loadingText" className="text-white">
        WELCOME TO FINSOCIAL
      </h1>
    </div>
  );
};

export default LoadingScreen;
