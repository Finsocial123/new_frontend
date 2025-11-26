"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

export default function MAAFramework() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 2,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.set(".text-box", { y: "100%", opacity: 0 });
      gsap.set(".image-slide", {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 0,
        zIndex: 1,
        clipPath: "inset(0% 0% 100% 0%)",
      });

      gsap.set(".text-title", { y: 30, opacity: 0 });
      gsap.set(".text-feature", { y: 30, opacity: 0 });

      gsap.set(".text-box-0", { y: 0, opacity: 1 });
      gsap.set(".image-slide-0", {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        zIndex: 1,
        clipPath: "inset(0% 0% 0% 0%)",
      });

      gsap.to(".text-title-0", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
        delay: 0.2,
      });

      gsap.to(".text-feature-0", {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out",
        delay: 0.4,
      });

      const mainTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".pinned-section",
          start: "top top",
          end: `+=${window.innerHeight * 5}px`,
          scrub: 1.5,
          pin: true,
          pinSpacing: true,
        },
      });

      for (let index = 0; index < 2; index++) {
        const currentTextBox = `.text-box-${index}`;
        const nextTextBox = `.text-box-${index + 1}`;
        const currentImage = `.image-slide-${index}`;
        const nextImage = `.image-slide-${index + 1}`;
        const currentIsEven = index % 2 === 0;

        if (currentIsEven) {
          mainTimeline
            .to(currentImage, { x: -727, zIndex: 20, duration: 0.8 })
            .to(currentTextBox, { opacity: 0 }, "-=0.2")
            .fromTo(
              nextTextBox,
              { y: "100%", opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7 },
              "-=0.8"
            )
            .fromTo(
              nextImage,
              {
                y: 0,
                scale: 1,
                opacity: 1,
                zIndex: 5,
                clipPath: "inset(0% 0% 100% 0%)",
              },
              {
                x: 0,
                scale: 1,
                opacity: 1,
                zIndex: 2,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.4,
                ease: "power2.inOut",
              },
              "-=0.3"
            )
            .to(
              currentImage,
              { y: 0, scale: 1, opacity: 0, zIndex: 1, duration: 0.3 },
              "-=0.35"
            )
            .fromTo(
              `.text-title-${index + 1}`,
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
              "-=0.2"
            )
            .fromTo(
              `.text-feature-${index + 1}`,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.2,
                ease: "power2.out",
              },
              "-=0.4"
            );
        } else {
          mainTimeline
            .to(currentImage, { zIndex: 1, duration: 0.01 })
            .to(currentTextBox, { x: -727, zIndex: 5, duration: 0.8 }, "-=0.01")
            .fromTo(
              nextImage,
              {
                y: "100%",
                scale: 0.95,
                opacity: 0,
                zIndex: 5,
                clipPath: "inset(0% 0% 100% 0%)",
              },
              {
                y: 0,
                x: 0,
                scale: 1,
                opacity: 1,
                zIndex: 3,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.8,
                ease: "power2.inOut",
              },
              "-=0.8"
            )
            .to(currentImage, { opacity: 0, zIndex: 1, duration: 0.3 }, "-=0.2")
            .fromTo(
              nextTextBox,
              { x: 727, y: "100%", opacity: 0 },
              { x: 727, y: 0, opacity: 1, duration: 0.8, zIndex: 10 },
              "-=0.8"
            )
            .fromTo(
              `.text-title-${index + 1}`,
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
              "-=0.5"
            )
            .fromTo(
              `.text-feature-${index + 1}`,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.2,
                ease: "power2.out",
              },
              "-=0.4"
            );
        }
      }
    }, containerRef);

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  const contentData = [
    {
      image: "/image.png",
      title: "Holistic Understanding",
      features: [
        "Clear and Thoughtful Context Interpretation",
        "Cultural and Situational Awareness",
        "Carefully Targeted Results",
      ],
    },
    {
      image: "/image (1).png",
      title: "Multimodal Integration",
      features: [
        "Integrated Data Processing",
        "Unified Analysis of Diverse Data",
        "Efficient Format Conversion",
      ],
    },
    {
      image: "/image (2).png",
      title: "Agentic Problem Solving",
      features: [
        "Independent Thinking Processes",
        "Organized Task Division",
        "Smart Solution Adjustment",
      ],
    },
  ];

 return (
    <div ref={containerRef} className="min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Pinned Section Container */}
      <div className="pinned-section w-full max-w-7xl aspect-[16/9] relative">
        {contentData.map((content, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className="absolute inset-0 flex p-4 gap-4 z-0"
              style={{ zIndex: 1 }}
            >
              {/* Text Side */}
              <div
                className={`w-1/2 flex items-center justify-center relative ${
                  isEven ? "order-1" : "order-2"
                }`}
              >
                <div
                  className={`text-box text-box-${index} w-full h-full absolute inset-0 flex items-center justify-center bg-[#181717] rounded-3xl p-8 md:p-12 z-[5]`}
                >
                  <div className="w-full max-w-md">
                    <h1
                      className={`text-title text-title-${index} text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight mb-8 md:mb-12`}
                    >
                      {content.title}
                    </h1>
                    <div className="space-y-4 md:space-y-6">
                      {content.features.map((feature, i) => (
                        <div
                          key={i}
                          className={`text-feature text-feature-${index} border border-blue-500/30 rounded-2xl p-4 md:p-6 bg-blue-500/5 backdrop-blur-sm`}
                        >
                          <h3 className="text-white font-medium text-base md:text-lg leading-relaxed">
                            {feature}
                          </h3>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Side */}
              <div
                className={`w-1/2 flex items-center justify-center relative ${
                  isEven ? "order-2" : "order-1"
                }`}
              >
                <div className="w-full h-full rounded-3xl relative overflow-hidden">
                  <div
                    className={`image-slide image-slide-${index} absolute inset-0 w-full h-full rounded-3xl overflow-hidden`}
                    style={{
                      boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                    }}
                  >
                    <img
                      src={content.image}
                      className="h-full w-full object-cover rounded-3xl"
                      alt={content.title}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
