"use client";

import React, { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// Lenis import (install @studio-freight/lenis) -- dynamic import to avoid SSR issues
import Lenis from "@studio-freight/lenis";
import { motion } from "framer-motion";
import { SplitText } from "gsap/all";

interface FormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

gsap.registerPlugin(ScrollTrigger);

export default function ScrollSection() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  const fields = [
    { id: "name", label: "Name", required: true },
    { id: "email", label: "Email", required: true },
    { id: "phone", label: "Phone Number", required: false },
    { id: "subject", label: "Subject", required: false },
  ];

  useEffect(() => {
    if (typeof window === "undefined" || !rootRef.current) return;

    const workSection = rootRef.current.querySelector(
      "[data-work=section]"
    ) as HTMLElement | null;
    if (!workSection) return;

    const workItems = Array.from(
      workSection.querySelectorAll("[data-work=item]")
    ) as HTMLElement[];

    // create ghost container used purely for scroll length and triggers
    const ghostContainer = document.createElement("div");
    ghostContainer.className = "ghost_work-container";
    workSection.appendChild(ghostContainer);

    const ghostItems = workItems.map(() => {
      const ghostItem = document.createElement("div");
      ghostItem.className = "ghost_work-item";
      // large height so each panel gets its own scroll space
      // ghostItem.style.cssText = "width:100%;height:400vh;";
      // reduced scroll length (adjust 250-350vh to taste)
      ghostItem.style.cssText = "width:100%;height:180vh;";
      ghostContainer.appendChild(ghostItem);
      return ghostItem;
    });

    // set initial styles (similar to original)
    gsap.set(workItems, {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      clipPath: "inset(0 0% 0 100%)",
    });

    const getBaseScrollTrigger = (ghostItem: Element) => ({
      trigger: ghostItem,
      scrub: true,
      start: "top bottom",
      end: "+200vh top",
    });

    const getImageInitialPosition = (index: number, imageIndex: number) => {
      const positions: Record<number, any> = {
        0: {
          scale: 0.8,
          y: index % 2 === 0 ? "175vh" : "-120vh",
          rotateZ: index % 2 === 0 ? "-5deg" : "5deg",
          zIndex: index % 2 === 0 ? 3 : 1,
        },
        1: {
          scale: 0.8,
          y: index % 2 === 0 ? "-225vh" : "300vh",
          zIndex: index % 2 === 0 ? 1 : 3,
          rotateZ: index % 2 === 0 ? "5deg" : "-5deg",
        },
        2: {
          scale: 0.8,
          y: index % 2 === 0 ? "300vh" : "-120vh",
          zIndex: 3,
          rotateZ: "5deg",
        },
        3: {
          scale: 0.8,
          y: index % 2 === 0 ? "-100vh" : "175vh",
          zIndex: 1,
          rotateZ: index % 2 === 0 ? "-5deg" : "-5deg",
        },
      };
      return positions[imageIndex] ?? { scale: 0.8 };
    };

    const getImageFinalPosition = (index: number, imageIndex: number) => ({
      scale: 1,
      y:
        index % 2 === 0
          ? imageIndex % 2 === 0
            ? "2vh"
            : "-2vh"
          : imageIndex % 2 === 0
          ? "-2vh"
          : "2vh",
      rotateZ:
        index % 2 === 0
          ? imageIndex % 2 === 0
            ? "2.5deg"
            : "-2.5deg"
          : imageIndex % 2 === 0
          ? "-2.5deg"
          : "2.5deg",
    });

    workItems.forEach((element, index) => {
      const lines = Array.from(
        element.querySelectorAll("[data-line]")
      ) as HTMLElement[];
      const itemBackground = element.querySelector(
        "[data-work=item-background]"
      ) as HTMLElement | null;
      const itemContainer = element.querySelector(
        "[data-work=item-container]"
      ) as HTMLElement | null;
      const itemOverlay = Array.from(
        element.querySelectorAll("[data-work=item-overlay]")
      ) as HTMLElement[];
      const itemImages = Array.from(
        element.querySelectorAll("[data-work=item-image]")
      ) as HTMLElement[];

      if (itemBackground) gsap.set(itemBackground, { scale: 1.2 });
      if (itemContainer) gsap.set(itemContainer, { xPercent: 40 });

      // clip reveal for the panel
      gsap.to(element, {
        clipPath: "inset(0 0 0 0%)",
        scrollTrigger: getBaseScrollTrigger(ghostItems[index]),
      });

      if (itemContainer)
        gsap.to(itemContainer, {
          xPercent: 0,
          scrollTrigger: getBaseScrollTrigger(ghostItems[index]),
        });

      if (itemBackground)
        gsap.to(itemBackground, {
          scale: 1,
          scrollTrigger: getBaseScrollTrigger(ghostItems[index]),
        });

      // text lines animation (first two lines if present)
      [0, 1].forEach((i) => {
        const line = lines[i];
        if (!line) return;
        gsap.set(line, { zIndex: 2, opacity: 0.9 });
        gsap.from(line, {
          opacity: i === 0 ? 0.95 : 0.5,
          yPercent: i === 0 ? 125 : -125,
          ease: "power2.inOut",
          duration: 1.25,
          scrollTrigger: {
            trigger: ghostItems[index],
            scrub: true,
            start: "-25% top",
            end: "15% top",
            toggleActions: "play reverse restart reverse",
          },
        });
      });

      // images animation
      itemImages.forEach((image, imageIndex) => {
        gsap.set(image, getImageInitialPosition(index, imageIndex));
        gsap.to(image, {
          ...getImageFinalPosition(index, imageIndex),
          scrollTrigger: {
            trigger: ghostItems[index],
            scrub: true,
            start: "5% top",
            end: "50% top",
          },
        });
      });

      if (itemBackground)
        gsap.to(itemBackground, {
          filter: "brightness(0.2) blur(7.5px)",
          scrollTrigger: {
            trigger: ghostItems[index],
            scrub: true,
            start: "20% top",
            end: "55% top",
          },
        });

      gsap.to(element, {
        xPercent: index === workItems.length - 1 ? 0 : -40,
        yPercent: index === workItems.length - 1 ? -40 : 0,
        scrollTrigger: {
          trigger: ghostItems[index],
          scrub: true,
          start: "100% bottom",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.to(itemOverlay, {
        opacity: 0.85,
        scrollTrigger: {
          trigger: ghostItems[index],
          scrub: true,
          start: "100% bottom",
          toggleActions: "play reverse play reverse",
        },
      });
      gsap.to(workSection, {
        opacity: 0,
        scrollTrigger: {
          trigger: workSection,
          start: "bottom 90%", // when near bottom
          end: "bottom top",
          scrub: true,
        },
      });
      // ✅ Make sure the contact (work) section is unpinned before next section
ScrollTrigger.create({
  trigger: workSection,
  start: "bottom 10%",
  onLeave: () => {
    gsap.set(workSection, { position: "relative", zIndex: 1 });
  },
});
// ✅ Smoothly fade out the glassmorphism background as we scroll to the next section
const glassBg = workSection.querySelector(".glass-bg");

if (glassBg) {
  gsap.to(glassBg, {
    opacity: 0, // fade out
    filter: "blur(15px)", // optional: add smooth blur dissolve
    scrollTrigger: {
      trigger: workSection,
      start: "bottom 60%", // starts fading when contact section is 60% visible
      end: "bottom top",   // fully gone when we reach the next section
      scrub: true,
    },
  });
}

    });
    // Hero text scroll up effect
    const heroTexts = rootRef.current.querySelector(".hero_texts");
    if (heroTexts) {
      gsap.to(heroTexts, {
        yPercent: -120,
        opacity: 0,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: heroTexts,
          start: "top top",
          end: "100% top",
          scrub: true,
        },
      });
    }

    requestAnimationFrame(() => {
  const header = rootRef.current?.querySelector(".header");
  if (header) {
    const heroSplit = new SplitText(header, { type: "chars, words" });
    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 0.6,
      ease: "expo.out",
      stagger: 0.04,
    });
  }
});


    // init lenis smooth scroll
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.05,
      duration: 1.2,
      wheelMultiplier: 0.7,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // ===== Peel-off transition between contact -> next section =====
      const contactSection = document.querySelector(".work_section");
const nextSection = document.querySelector(".extra_section");
const glassBg = contactSection?.querySelector(".glass-bg");

if (contactSection && nextSection && glassBg) {
  gsap.set(nextSection, { clipPath: "inset(100% 0 0 0)", opacity: 0 });

  gsap.timeline({
    scrollTrigger: {
      trigger: contactSection,
      start: "bottom bottom",
      end: "bottom top",
      scrub: true,
    },
  })
    .to(glassBg, {
      opacity: 0.3,      // reduce glass smoothly
      filter: "blur(10px)", // gradual blur dissolve
      ease: "power1.inOut",
    })
    .to(contactSection, {
      opacity: 0.6,      // fade out section gradually
      ease: "power1.inOut",
    }, "<")
    .to(nextSection, {
      clipPath: "inset(0% 0 0 0)", // reveal next section
      opacity: 1,
      ease: "power1.inOut",
    }, "<");
}


    // cleanup
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.killTweensOf("*");
      if (ghostContainer && ghostContainer.parentNode)
        ghostContainer.parentNode.removeChild(ghostContainer);
    };
  }, []);
useEffect(() => {
  const headerEl = rootRef.current?.querySelector(".header") as HTMLElement;
  if (!headerEl) return;

  const text = headerEl.textContent || "";
  headerEl.innerHTML = text
    .split("")
    .map((char) => {
      if (char === " ") return `<span class="char inline-block w-[0.25em]">&nbsp;</span>`;
      return `<span class="char inline-block text-white">${char}</span>`;
    })
    .join("");

  const chars = headerEl.querySelectorAll(".char");

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });

  tl.from(chars, {
    y: 30,
    scale: 0,
    opacity: 0,
    color: "#ff0000",
    rotation: () => gsap.utils.random(-15, 15), // random rotation
    stagger: 0.05,
    duration: 0.6,
    ease: "back.out(1.5)",
  })
    .to(chars, {
      color: "#000",
      stagger: 0.05,
      duration: 0.5,
    })
    .to(chars, {
      y: 0,
      scale: 1,
      rotation: () => gsap.utils.random(-5, 5), // subtle rotation after landing
      opacity: 1,
      duration: 0.5,
      ease: "power1.inOut",
    }, "+=1");

}, []);

useEffect(() => {
  const infoEl = rootRef.current?.querySelector(".header-info") as HTMLElement;
  if (!infoEl) return;

  // Split each word into a span
  const text = infoEl.textContent || "";
  infoEl.innerHTML = text
    .split(" ")
    .map(
      (word) =>
        `<span class="word inline-block mr-1" style="display:inline-block">${word}</span>`
    )
    .join(" ");

  const words = infoEl.querySelectorAll(".word");

  gsap.from(words, {
    y: 50,          // move from below
    opacity: 0,     // fade in
    stagger: 0.08,   // one by one
    duration: 0.6,
    ease: "power3.out"
  });
}, []);


useEffect(() => {
  if (!titleRef.current) return;

  const title = titleRef.current;

  // Split text into chars manually
  const text = title.textContent || "";
  title.innerHTML = text
    .split("")
    .map((char) => {
      if (char === " ") return `<span class="char ">&nbsp;</span>`;
      return `<span class="char  inline-block">${char}</span>`;
    })
    .join("");

  const chars = title.querySelectorAll(".char");

  gsap.fromTo(
    chars,
    {
      'will-change': 'opacity, transform',
      opacity: 0,
      xPercent: () => gsap.utils.random(-200, 200),
      yPercent: () => gsap.utils.random(-150, 150),
    },
    {
      ease: "power1.out",
      opacity: 1,
      xPercent: 0,
      yPercent: 0,
      stagger: { each: 0.01, grid: "auto", from: "random" },
      scrollTrigger: {
        trigger: title,
        start: "top bottom",  // start when the top is at bottom of viewport
        end: "top center",       // end when top reaches top
        scrub: 4,             // animation plays normally (not tied to scroll)
      },
    }
  );
}, []);




  return (
    <div ref={rootRef} className="overflow-x-hidden">
      <section className="hero_section  h-screen relative">
        <div className="hero_container w-[99vw] h-screen flex items-end justify-between relative">
          <div className="hero_image-wrapper fixed inset-0 z-0">
            <img
              src="/assets/contact1.jpg"
              alt="hero"
              className="hero_image object-cover w-full h-full"
            />
          </div>

          <div className="hero_texts flex items-center justify-center flex-col gap-9 text-white uppercase w-full h-screen p-20 z-100 leading-none font-display">
            <div className="line-wrapper overflow-hidden">
              <div className="header line text-[12vw] ">Get In Touch</div>
            </div>
            <div className="header-info">
              Have questions? We're here to help you on your AI journey with our
              AI-powered solutions.
            </div>
          </div>
        </div>
      </section>

      <section className="work_section relative " data-work="section">
        <div className="work_container relative">
          <article
            className="work_item h-screen w-screen flex relative"
            data-work="item"
          >
            <div
              className="work_item-container w-full h-full relative"
              data-work="item-container"
            >
              {/* ✅ GLASSMORPHISM BACKGROUND (no image) */}
              <div className="work_item-background absolute inset-0 glass-bg"></div>

              {/* ✅ TEXT CONTENT */}
              <div className="work_item-wrapper top-20 z-10 relative w-full h-full p-10 flex flex-col lg:flex-row justify-between items-start gap-12">
                {/* ✅ CONTACT FORM */}
                <form
                  onSubmit={handleSubmit}
                  className="w-full lg:w-2/4 p-10 rounded-3xl"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {fields.map(({ id, label, required }) => {
                      const value = formData[id as keyof FormData];
                      const isActive =
                        focusedField === id || value.trim().length > 0;

                      return (
                        <div key={id} className="relative w-full">
                          <motion.label
                            animate={{
                              y: isActive ? -26 : 0,
                              scale: isActive ? 0.75 : 1,
                              color: isActive ? "#000" : "#555",
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 20,
                            }}
                            className="absolute left-0 top-1 text-lg pointer-events-none origin-left"
                          >
                            {label}
                            {required && (
                              <span className="text-red-500">*</span>
                            )}
                          </motion.label>

                          <input
                            type="text"
                            name={id}
                            value={value}
                            onChange={handleChange}
                            onFocus={() => setFocusedField(id)}
                            onBlur={() => setFocusedField(null)}
                            required={required}
                            className="w-full bg-transparent border-b-2 border-gray-500 focus:border-[#030949] text-black outline-none pt-5 pb-1 px-2"
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* ✅ MESSAGE FIELD */}
                  <div className="relative mt-10">
                    <motion.label
                      animate={{
                        y:
                          focusedField === "message" ||
                          formData.message.trim().length > 0
                            ? -26
                            : 0,
                        scale:
                          focusedField === "message" ||
                          formData.message.trim().length > 0
                            ? 0.75
                            : 1,
                        color:
                          focusedField === "message" ||
                          formData.message.trim().length > 0
                            ? "#000"
                            : "#555",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                      className="absolute left-0 top-1 text-lg pointer-events-none origin-left"
                    >
                      Message <span className="text-red-500">*</span>
                    </motion.label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      rows={4}
                      className="w-full bg-transparent border-b-2 border-gray-500 focus:border-[#030949] text-black outline-none pt-5 pb-1 resize-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    type="submit"
                    className="flex mt-10 mx-auto px-5 bg-[#030949] hover:bg-[#0096c7] text-white py-3 rounded-full text-lg font-semibold shadow-lg"
                  >
                    Send Message
                  </motion.button>
                </form>

                {/* ✅ CONTACT INFO SECTION (Right Side) */}
                <div className="w-full lg:w-1/3 flex flex-col gap-10">
                  {/* Email Us */}
                  <div className="p-6  rounded-2xl shadow-md ">
                    <h4 className="text-xl font-semibold text-[#030949] mb-3">
                      Email Us
                    </h4>
                    <div>
                      <p className="font-medium text-white/60">
                        General Inquiries:
                      </p>
                      <a
                        href="mailto:info@finsocialdigitalsystems.com"
                        className="text-blue-950 hover:underline"
                      >
                        info@finsocialdigitalsystems.com
                      </a>
                    </div>
                    <div className="mt-3">
                      <p className="font-medium text-white/60">Support:</p>
                      <a
                        href="mailto:contact@finsocialdigitalsystems.com"
                        className="text-blue-950 hover:underline"
                      >
                        contact@finsocialdigitalsystems.com
                      </a>
                    </div>
                  </div>

                  {/* Call Us */}
                  <div className="p-6  rounded-2xl shadow-md ">
                    <h4 className="text-xl font-semibold text-[#030949] mb-3">
                      Call Us
                    </h4>
                    <div>
                      <p className="font-medium text-white/60">Main Office:</p>
                      <a
                        href="tel:+918669024960"
                        className="text-blue-950 hover:underline"
                      >
                        +91 8669024960
                      </a>
                    </div>
                    <div className="mt-3">
                      <p className="font-medium text-white/60">
                        Customer Support:
                      </p>
                      <a
                        href="tel:+918552905966"
                        className="text-blue-950 hover:underline"
                      >
                        +91 8552905966
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      {/* ✅ SMOOTH NEXT SECTION — slides up naturally */}
       <section className="extra_section min-h-screen relative flex items-center justify-center overflow-hidden z-[1] px-4 py-20 sm:py-24 md:py-32">
  {/* Animated gradient background */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#6D83F2] via-[#B794F6] to-[#F6D365] animate-gradient-slow"></div>

  {/* Top gradient overlay */}
  <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/60 to-transparent z-0"></div>

  {/* Content Container */}
  <div className="extra_container flex flex-col items-center justify-center text-center space-y-10 sm:space-y-14 md:space-y-16 z-10 relative w-full max-w-6xl">
    
    {/* Title */}
    <h2
      ref={titleRef}
      className="content__title font-bold text-white drop-shadow-lg leading-tight
        text-4xl sm:text-5xl md:text-7xl lg:text-8xl px-2"
    >
      <span className="mr-2 inline-block">FREQUENTLY</span>
      <span className="inline-block">ASKED</span>
      <span className="block">QUESTIONS</span>
    </h2>

    {/* FAQ List */}
    <div className="space-y-6 w-full sm:w-4/5 md:w-2/3">
      
      {/* FAQ Item 1 */}
      <div className="faq_item p-5 sm:p-6 md:p-8 flex flex-col items-start justify-start bg-white/20 backdrop-blur-2xl shadow-xl rounded-2xl border border-white/30 cursor-pointer transform hover:scale-[1.02] transition-all duration-300">
        <h4 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-2 drop-shadow-md">
          How quickly can I expect a response to my inquiry?
        </h4>
        <p className="text-gray-100 text-start leading-relaxed text-sm sm:text-base">
          We strive to respond to all inquiries within 24 hours during business days. For urgent matters, please call our customer support line.
        </p>
      </div>

      {/* FAQ Item 2 */}
      <div className="faq_item p-5 sm:p-6 md:p-8 flex flex-col items-start justify-start bg-white/20 backdrop-blur-2xl shadow-xl rounded-2xl border border-white/30 cursor-pointer transform hover:scale-[1.02] transition-all duration-300">
        <h4 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-2 drop-shadow-md">
          Are there job opportunities at Finsocial AI?
        </h4>
        <p className="text-gray-100 text-start leading-relaxed text-sm sm:text-base">
          Yes, we're always looking for talented individuals to join our team. Please visit our Careers page for current openings or send your resume to info@finsocialdigitalsystems.com.
        </p>
      </div>
    </div>
  </div>

  {/* Soft blur blobs for depth */}
  <div className="absolute -top-20 -left-20 w-56 sm:w-72 h-56 sm:h-72 bg-purple-400/40 blur-[100px] rounded-full"></div>
  <div className="absolute bottom-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-blue-400/40 blur-[120px] rounded-full"></div>
</section>


    </div>
  );
}
