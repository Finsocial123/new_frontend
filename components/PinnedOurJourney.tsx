"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import OurJourney from "./OurJourney";

gsap.registerPlugin(ScrollTrigger);

export default function PinnedOurJourney() {
  const wrapperRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!wrapperRef.current) return;

    const section = wrapperRef.current;

    // --- 1. PIN THE SECTION ---
    // The main pin behavior remains the same.
    ScrollTrigger.create({
      trigger: section,
      start: "top top", 
      end: "+=250vh", // Pin duration
      pin: true,
      scrub: true,
      pinSpacing: true,
      // Optional: use onEnter/onLeave to manage z-index if needed, 
      // but keeping CoreValues z-index higher is usually enough.
    });

    // We removed the 'gsap.to(section, { opacity: 0, ... })' exit animation.

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    // Set a lower base z-index (e.g., z-10) so the CoreValues section (z-20/higher) can overlap it.
    <section ref={wrapperRef} className="rounded-t-3xl -top-4 relative z-10"> 
      <OurJourney />
    </section>
  );
}