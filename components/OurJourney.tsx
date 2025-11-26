"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
// Assuming the import is correct for the utility file
import { horizontalLoop, TimelineCard } from "./TimelineCard";

// Register GSAP plugins (only needs to be done once)
gsap.registerPlugin(Draggable, InertiaPlugin);

// Define Slide type with the new date property
interface Slide {
  heading: string;
  description: string;
  caption: string;
  timelineDate: { month: string; year: string };
}

const slidesData: Slide[] = [
  {
    heading: "AI Breakthroughs: Setting Industry Benchmarks",
    description:
      "Developed breakthrough generative AI models that set new industry benchmarks.",
    caption: "Layout nº001",
    timelineDate: { month: "02", year: "24" },
  },
  {
    heading: "Launching Hind AI: Revolutionizing Intelligent Automation",
    description:
      "Officially launched Hind AI, marking the beginning of a new era in intelligent automation and creative problem solving.",
    caption: "Layout nº001",
    timelineDate: { month: "04", year: "24" },
  },
  {
   heading: "Building Excellence: Forming Our World-Class AI Team ",
    description:
      "Initiated the process of building a world-class team and deepening our AI research.",
    caption: "Layout nº001",
    timelineDate: { month: "05", year: "24" },
  },
  {
    heading: "Accelerating Innovation: Expanding Vision & Leadership ",
    description:
      "Expanded our vision by hiring a dedicated team and welcoming new co-founders, accelerating innovation.",
    caption: "Layout nº002",
    timelineDate: { month: "06", year: "24" },
  },
  {
    heading: "Commitment to India: Establishing Finsocial Digital Systems",
    description:
      "Registered in India as Finsocial Digital Systems, cementing our commitment to local innovation.",
    caption: "Layout nº003",
    timelineDate: { month: "07", year: "24" },
  },
  {
    heading: "First Growth Milestone: Achieving a 10-Member Team",
    description:
      "Reached a pivotal milestone with a 10-member team, laying the foundation for rapid growth.",
    caption: "Layout nº004",
    timelineDate: { month: "09", year: "24" },
  },
  {
    heading: "Scaling Ambition: Growing to 25 Passionate Members ",
    description:
      "Expanded our team to 25 passionate members, driving forward our research and development.",
    caption: "Layout nº005",
    timelineDate: { month: "12", year: "24" },
  },
];

const Slider: React.FC = () => {
  const sliderListRef = useRef<HTMLDivElement>(null);
  // Separate refs for month and year step containers
  const monthStepsParentRef = useRef<HTMLDivElement>(null);
  const yearStepsParentRef = useRef<HTMLDivElement>(null);

  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0); // 0-based index
  const loopRef = useRef<TimelineCard | null>(null);

  const totalSlides = slidesData.length;
  // For the total slide count (04) you'll still use the total length
  const formattedTotal = totalSlides < 10 ? `0${totalSlides}` : totalSlides;

  // Dynamically generate step elements for the counter display
  const { monthStepElements, yearStepElements } = useMemo(() => {
    const monthElements = slidesData.map((slide, index) => (
      <h2
        key={index}
        data-slide-count="month-step"
        className="count-heading text-color-light text-[1em] leading-none m-0 w-[2ch]"
      >
        {slide.timelineDate.month}
      </h2>
    ));

    const yearElements = slidesData.map((slide, index) => (
      <h2
        key={index}
        data-slide-count="year-step"
        className="count-heading text-color-light text-[1em] leading-none m-0 w-[2ch]"
      >
        {slide.timelineDate.year}
      </h2>
    ));

    return { monthStepElements: monthElements, yearStepElements: yearElements };
  }, []);

  // Effect for initializing the GSAP loop
  useEffect(() => {
    const slides = gsap.utils
      .toArray(slideRefs.current)
      .filter((e) => e !== null);

    if (
      !slides.length ||
      !monthStepsParentRef.current ||
      !yearStepsParentRef.current
    )
      return;

    // Get all the step elements to animate their Y position
    const allMonths = Array.from(
      monthStepsParentRef.current.children
    ) as HTMLElement[];
    const allYears = Array.from(
      yearStepsParentRef.current.children
    ) as HTMLElement[];

    // Set the initial 'active' class on the slide that will be visible (index 1 in the HTML/CSS)
    slides[1]?.classList.add("active");

    const loop = horizontalLoop(slides as Element[], {
      paused: true,
      draggable: true,
      center: false,
      onChange: (element, index) => {
        const slidesHTMLElements = slides as HTMLElement[];
        slidesHTMLElements.forEach((slide) => slide.classList.remove("active"));

        // Determine the VISUALLY active slide
        const nextSibling =
          slidesHTMLElements[index].nextElementSibling || slidesHTMLElements[0];
        nextSibling.classList.add("active");

        // Calculate the visual active index
        let visualActiveIndex = slidesHTMLElements.indexOf(
          nextSibling as HTMLElement
        );
        setCurrentStepIndex(visualActiveIndex);

        // Animate the Month counter
        gsap.to(allMonths, {
          y: `${-100 * visualActiveIndex}%`,
          ease: "power3",
          duration: 0.45,
        });

        // Animate the Year counter
        gsap.to(allYears, {
          y: `${-100 * visualActiveIndex}%`,
          ease: "power3",
          duration: 0.45,
        });
      },
    });

    loopRef.current = loop;

    // Initial counter sync (set to the starting visual active index, which is 1)
    gsap.set(allMonths, { y: `${-100 * 1}%` });
    gsap.set(allYears, { y: `${-100 * 1}%` });
    setCurrentStepIndex(1); // Starting index is 1

    // Click handlers for slides
    slides.forEach((slide, i) => {
      slide.addEventListener("click", () => {
        // Original logic: "substract 1 from our clicked index..."
        loop.toIndex(i - 1, { ease: "power3", duration: 0.725 });
      });
    });

    return () => {
      loop.kill();
    };
  }, []); // Empty dependency array means this runs once on mount

  // Navigation handlers
  const handleNext = () => {
    loopRef.current?.next({ ease: "power3", duration: 0.725 });
  };

  const handlePrev = () => {
    loopRef.current?.previous({ ease: "power3", duration: 0.725 });
  };

  // Helper function for button arrow SVG
  const ArrowSVG = ({ className = "" }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      viewBox="0 0 17 12"
      fill="none"
      className={`button-arrow flex-none w-[1em] h-[.75em] ${className}`}
    >
      <path
        d="M6.28871 12L7.53907 10.9111L3.48697 6.77778H16.5V5.22222H3.48697L7.53907 1.08889L6.28871 0L0.5 6L6.28871 12Z"
        fill="currentColor"
      ></path>
    </svg>
  );

  return (
    <section className=" justify-center items-center min-h-screen flex relative text-[1.1vw]">
      {/* Overlay (Left Sidebar) */}
      <div className="overlay z-10 rounded-t-3xl bg-gradient-to-r from-black via-black/95 to-transparent justify-start items-center w-1/2 h-full pl-[2em] flex absolute inset-0">
        <div className="overlay-inner flex-col justify-between items-start h-[28.125em] flex">
          {/* Slide Counter - UPDATED STRUCTURE */}
          <div className=" gap-x-[.2em] flex-row justify-start items-center font-pp-neue-corp text-[5.625em] font-bold flex">
            {/* MONTH Column */}
            <div
              className="count-column h-[1em] overflow-hidden"
              ref={monthStepsParentRef}
            >
              {monthStepElements}
            </div>

            {/* Divider */}
            <div className="count-row-divider bg-color-light w-[2px] h-[.75em] rotate-[15deg]"></div>

            {/* YEAR Column */}
            <div
              className="count-column h-[1em] overflow-hidden"
              ref={yearStepsParentRef}
            >
              {yearStepElements}
            </div>

            {/* Divider */}
            <div className="count-row-divider bg-color-light w-[2px] h-[.75em] rotate-[15deg]"></div>

            {/* Total Slides Column */}
            {/* <div className="count-column">
                            <h2 data-slide-count="total" className="count-heading text-[1em] leading-none m-0 w-[2ch]">
                                {formattedTotal}
                            </h2>
                        </div> */}
          </div>

          {/* Navigation Buttons (Remains the same) */}
          <div className="overlay-nav-row-custom gap-x-[2em] flex">
            {/* Previous Button */}
            <button
              aria-label="previous slide"
              data-slider="button-prev"
              onClick={handlePrev}
              className="button-custom bg-transparent text-white border border-solid border-white/20 hover:border-white/50 rounded-[.4em] justify-center items-center w-[4em] h-[4em] p-0 flex relative text-inherit"
            >
              <ArrowSVG />
              {/* <div className="button-overlay-custom z-10 absolute inset-[-1px]">
                <OverlayCorner />
                <OverlayCorner className="absolute inset-0 top-0 right-0 rotate-90" />
                <OverlayCorner className="absolute inset-0 bottom-0 left-0 rotate-[-90deg]" />
                <OverlayCorner className="absolute inset-0 bottom-0 right-0 rotate-180" />
              </div> */}
            </button>

            {/* Next Button */}
            <button
              aria-label="next slide"
              data-slider="button-next"
              onClick={handleNext}
              className="button-custom bg-transparent text-white border border-solid border-white/20 hover:border-white/50 rounded-[.4em] justify-center items-center w-[4em] h-[4em] p-0 flex relative text-inherit"
            >
              <ArrowSVG className="rotate-180" />
              {/* <div className="button-overlay-custom z-10 absolute inset-[-1px]">
                <OverlayCorner />
                <OverlayCorner className="absolute inset-0 top-0 right-0 rotate-90" />
                {/* <OverlayCorner className="absolute inset-0 bottom-0 left-0 rotate-[-90deg]" /> */}
                {/* <OverlayCorner className="absolute inset-0 bottom-0 right-0 rotate-180" /> */}
              {/* </div>  */}
            </button>
          </div>
        </div>
      </div>

      {/* Main Slider Content (Remains the same) */}
      <div className="main z-0 w-full h-full absolute inset-0 overflow-hidden">
    <div className="slider-wrap justify-start items-center w-full h-full flex">
        <div
            data-slider="list"
            className="slider-list flex-row justify-start items-stretch flex relative"
            ref={sliderListRef}
        >
            {slidesData.map((slide, index) => (
                <div
                    key={index}
                    data-slider="slide"
                    className={`slider-slide flex-none w-[42.5em] h-[28em] px-[1.25em] relative transition-opacity duration-400 ${
                        // Keep original logic for active class
                        index === 1 ? "active" : ""
                    }`}
                    ref={(el) => (slideRefs.current[index] = el)}
                >
                    {/*  CARD UI */}
                    <div className="slide-inner 
                                    rounded-[.8em] 
                                    w-full h-full 
                                    relative 
                                    overflow-hidden 
                                    backdrop-blur-sm
                                    bg-white/5
                                    border border-neutral-700 
                                    shadow-2xl 
                                    p-[2.5em] 
                                    flex flex-col 
                                    justify-center">
                        
                        {/* Milestone Content */}
                        <div className="content-area">
                            <h3 className="text-color-light text-[1.8em] font-extrabold leading-tight mb-[.5em]">
                                {slide.heading}
                            </h3>
                            <p className="text-white/70 text-[1em] leading-relaxed">
                                {slide.description}
                            </p>
                        </div>
                        
                        {/* Timeline Date (Month/Year) - Bottom Right Corner */}
                        {/* This pulls the data already being used in the counter for redundancy/context */}
                        <div className="card-timeline-date z-10 self-end">
                            <span className="text-neutral-500 font-bold text-[1em]">
                                MILESTONE DATE:
                            </span>
                            <span className="text-color-light font-pp-neue-corp font-bold text-[1.5em] ml-[.5em]">
                                {slide.timelineDate.month}/{slide.timelineDate.year}
                            </span>
                        </div>
                        
                        {/* Original Caption (Now placed subtly) */}
                        {/* <div className="slide-caption-subtle absolute top-[1.25em] right-[1.5em]">
                            <p className="caption text-white/50 text-[.75em] font-['arial'] m-0">
                                {slide.caption}
                            </p>
                        </div> */}

                    </div>
                    {/* CARD UI */}
                </div>
            ))}
        </div>
    </div>
</div>
    </section>
  );
};

export default Slider;
