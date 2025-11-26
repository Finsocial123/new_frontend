import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HowItWorks = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const page2 = document.querySelector(".page-2");
    const page3 = document.querySelector(".page-3");

    // Create a timeline for sequential animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%", // 3x viewport height for smooth scrolling through all pages
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    // Animation sequence:
    // 0-33%: Page 1 visible
    // 33-66%: Transition to Page 2
    // 66-100%: Transition to Page 3

    tl.to({}, { duration: 1 }) // Hold Page 1
      .to(page2, {
        yPercent: -90,
        duration: 1,
        ease: "power2.inOut",
      })
      .to({}, { duration: 1 }) // Hold Page 2
      .to(page3, {
        yPercent: -84,
        duration: 1,
        ease: "power2.inOut",
      })
      .to({}, { duration: 1 }); // Hold Page 3

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full relative overflow-hidden"
    >
      <div className="animation-container h-screen w-full overflow-hidden relative rounded-3xl flex items-center justify-center">
        {/* Page 1 - Base layer */}
        <section className="page page-1 top-9 h-full w-full flex items-center justify-center text-white text-4xl font-bold relative rounded-3xl backdrop-blur-sm bg-white/2 border border-white/10 shadow-2xl overflow-hidden">
          <h2 className="w-auto mb-6 font-light absolute lg:top-2 top-3 left-7 text-xl lg:text-3xl">
            Connect
          </h2>

          <div className="relative w-[500px] h-[450px] lg:h-[500px] flex lg:items-center items-start justify-center">
            <img
              src="/assets/Landing/howItWorks.png"
              alt="Phone Profile Screen"
              className="absolute bottom-1 right-0 w-auto h-[400px] lg:h-[500px] transform top-14 left-8 lg:left-14"
              style={{ zIndex: 10 }}
            />

            <img
              src="/BigEllipse.png"
              alt="Big Ellipse"
              className="absolute left-1/2 top-[12rem] lg:top-1/2 w-[250px] lg:w-[350px] h-[250px] lg:h-[350px] -translate-x-1/2 -translate-y-1/2 blur-md"
              style={{ zIndex: 1 }}
            />
            <img
              src="/BigEllipse.png"
              alt="Big Ellipse Right"
              className="absolute left-[40%] lg:left-[50%] top-[40%] lg:top-[70%] w-[250px] lg:w-[350px] h-[250px] lg:h-[350px] -translate-y-1/2 blur-md"
              style={{ zIndex: 2 }}
            />
            <img
              src="/smallEllipse.png"
              alt="Small Ellipse"
              className="absolute left-9 bottom-20 w-[30px] h-[30px] blur-sm"
              style={{ zIndex: 3 }}
            />
            <img
              src="/smallEllipse.png"
              alt="Small Ellipse"
              className="absolute right-10 lg:right-16 top-24 w-[30px] h-[30px] blur-sm"
              style={{ zIndex: 3 }}
            />
            <img
              src="/BigEllipse.png"
              alt="Big Ellipse"
              className="absolute left-[5%] lg:left-[20%] top-[30%] lg:top-[60%] w-[250px] h-[250px] blur-md"
              style={{ zIndex: 4 }}
            />
            <img
              src="/smallEllipse.png"
              alt="Small Ellipse"
              className="absolute right-20 bottom-[-12%] w-[30px] h-[30px] blur-sm"
              style={{ zIndex: 3 }}
            />
          </div>
        </section>

        {/* Page 2 - Slides over Page 1 */}
        <section className="page page-2 h-full w-full flex items-center justify-center text-white text-4xl font-bold absolute top-full left-0 rounded-3xl backdrop-blur-sm bg-white/2 border border-white/10 shadow-2xl overflow-hidden">
          <h2 className="w-auto mb-6 font-light absolute top-2 left-7 text-xl lg:text-3xl">
            Command
          </h2>

          <div className="relative w-[500px] h-[500px] lg:h-[500px] flex lg:items-center items-start justify-center">
            <img
              src="/assets/Landing/howItWorks2.png"
              alt="Phone Profile Screen"
              className="absolute bottom-1 right-0 w-auto h-[400px] lg:h-[500px] transform top-14 left-8 lg:left-14"
              style={{ zIndex: 10 }}
            />

            <img
              src="/BigEllipse.png"
              alt="Big Ellipse"
              className="absolute left-1/2 top-[12rem] lg:top-1/2 w-[250px] lg:w-[350px] h-[250px] lg:h-[350px] -translate-x-1/2 -translate-y-1/2 blur-md"
              style={{ zIndex: 1 }}
            />
            <img
              src="/BigEllipse.png"
              alt="Big Ellipse Right"
              className="absolute left-[40%] lg:left-[50%] top-[40%] lg:top-[70%] w-[250px] lg:w-[350px] h-[250px] lg:h-[350px] -translate-y-1/2 blur-md"
              style={{ zIndex: 2 }}
            />
            <img
              src="/smallEllipse.png"
              alt="Small Ellipse"
              className="absolute left-9 bottom-20 w-[30px] h-[30px] blur-sm"
              style={{ zIndex: 3 }}
            />
            <img
              src="/smallEllipse.png"
              alt="Small Ellipse"
              className="absolute right-10 lg:right-16 top-24 w-[30px] h-[30px] blur-sm"
              style={{ zIndex: 3 }}
            />
            <img
              src="/BigEllipse.png"
              alt="Big Ellipse"
              className="absolute left-[5%] lg:left-[20%] top-[30%] lg:top-[60%] w-[250px] h-[250px] blur-md"
              style={{ zIndex: 4 }}
            />
            <img
              src="/smallEllipse.png"
              alt="Small Ellipse"
              className="absolute right-20 bottom-[-12%] w-[30px] h-[30px] blur-sm"
              style={{ zIndex: 3 }}
            />
          </div>
        </section>

        {/* Page 3 - Slides over Page 2 */}
        <section className="page page-3 h-full w-full flex items-center justify-center text-white text-4xl font-bold absolute top-full left-0 rounded-3xl backdrop-blur-sm bg-white/2 border border-white/10 shadow-2xl overflow-hidden">
          <h2 className="w-auto mb-6 font-light absolute top-2 left-7 text-xl lg:text-3xl">
            Confirm
          </h2>

          <div className="relative w-[500px] h-[550px] lg:h-[500px] flex lg:items-center items-start  justify-center">
            <img
              src="/assets/Landing/howItWorks3.png"
              alt="Phone Command Screen"
              className="absolute right-0 w-auto h-[400px] lg:h-[500px] transform left-1"
              style={{ zIndex: 10 }}
            />

            <img
              src="/BigEllipse.png"
              alt="Big Ellipse"
              className="absolute left-[40%] lg:left-1/2 top-[40%] lg:top-[60%] w-[250px] lg:w-[350px] h-[250px] lg:h-[350px] - -translate-x-1/2 -translate-y-1/2 blur-sm"
              style={{ zIndex: 1 }}
            />
            <img
              src="/BigEllipse.png"
              alt="Big Ellipse Right"
              className="absolute left-[40%] top-[30%] lg:top-[40%] w-[250px] lg:w-[350px] h-[250px] lg:h-[350px] -translate-y-1/2 blur-sm"
              style={{ zIndex: 2 }}
            />
            <img
              src="/BigEllipse.png"
              alt="Big Ellipse Right"
              className="absolute left-[65%] top-[50%] lg:top-[70%] w-[100px] h-[100px] -translate-y-1/2 blur-sm"
              style={{ zIndex: 3 }}
            />
            <img
              src="/BigEllipse.png"
              alt="Big Ellipse Right"
              className="absolute left-[5%] top-[20%] w-[250px] h-[250px] -translate-y-1/2 blur-sm"
              style={{ zIndex: 3 }}
            />
            <img
              src="/smallEllipse.png"
              alt="Small Ellipse"
              className="absolute right-[-2%] top-[75%] w-[30px] h-[30px] -translate-y-1/2 blur-sm"
              style={{ zIndex: 4 }}
            />
            <img
              src="/smallEllipse.png"
              alt="Small Ellipse"
              className="absolute left-[60%] top-2 w-[30px] h-[30px] -translate-y-1/2 blur-sm"
              style={{ zIndex: 4 }}
            />
            <img
              src="/BigEllipse.png"
              alt="Big Ellipse"
              className="absolute left-[2%] top-[35%] w-[30px] h-[30px] -translate-y-1/2 blur-sm"
              style={{ zIndex: 2 }}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default HowItWorks;
