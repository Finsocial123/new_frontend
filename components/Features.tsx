"use client";

import React, { useRef, useEffect, useState } from "react";
import { MessageCircle, Mic, Users, FileText, LogIn } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaFacebook, FaGoogle } from "react-icons/fa";
import { useMediaQuery } from "react-responsive";
import HexagonPuzzle from "./HexagonPuzzle";
import ChatNativeTrading from "./ChatNativeTrading";

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement[]>([]);
  const [activeSection, setActiveSection] = useState(0);

  const AnimatedCandlesticks = () => {
    const svgRef = useRef<SVGSVGElement>(null);

    const candleData = Array.from({ length: 16 }, () => {
      const height = 40 + Math.random() * 100;
      const isBullish = Math.random() > 0.5;
      return { height, isBullish };
    });

    useEffect(() => {
      if (!svgRef.current) return;

      const candleBodies =
        svgRef.current.querySelectorAll<SVGRectElement>(".candle-body");
      const evenCandles = Array.from(candleBodies).filter(
        (_, i) => i % 2 === 0
      );
      const oddCandles = Array.from(candleBodies).filter((_, i) => i % 2 !== 0);

      gsap.to(evenCandles, {
        scaleY: 1.3,
        transformOrigin: "center center",
        duration: 0.7,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.08, from: "start" },
      });

      gsap.to(oddCandles, {
        scaleY: 0.7,
        transformOrigin: "center center",
        duration: 0.7,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.08, from: "end" },
      });

      gsap.to(candleBodies, {
        opacity: gsap.utils.wrap([0.85, 1]),
        duration: 0.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.1, from: "random" },
      });
    }, []);

    return (
      <svg
        ref={svgRef}
        className="w-[260px] md:w-[320px] lg:w-[420px] h-auto lg:relative"
        viewBox="0 0 520 240"
      >
        {candleData.map((candle, i) => {
          const x = 20 + i * 22;
          const halfHeight = candle.height / 2;
          const centerY = 120;
          const y = centerY - halfHeight;
          const color = candle.isBullish ? "green" : "red";

          return (
            <g key={i} className="candle">
              <line
                suppressHydrationWarning
                className="candle-wick"
                x1={x + 5}
                x2={x + 5}
                y1={y - 10}
                y2={y + candle.height + 10}
                stroke={color}
                strokeWidth="1"
                strokeLinecap="square"
                opacity="0.9"
              />
              <rect
                suppressHydrationWarning
                className="candle-body"
                x={x}
                y={y}
                width="10"
                height={candle.height}
                fill={color}
                stroke={color}
                strokeWidth="1"
                opacity="0.95"
                rx="0"
                ry="0"
              />
            </g>
          );
        })}
      </svg>
    );
  };

  useEffect(() => {
    if (activeSection !== 0) return;

    const heading = document.querySelector(".signup-heading");
    if (!heading) return;

    const chars = gsap.utils.toArray<HTMLElement>(".signup-heading .char");
    if (!chars.length) return;

    gsap.set(chars, {
      autoAlpha: 1,
      yPercent: (i) => (i % 2 === 0 ? 150 : -150),
      rotateX: 90,
    });

    const evenChars = chars.filter((_, i) => i % 2 === 0);
    const oddChars = chars.filter((_, i) => i % 2 !== 0);

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8, delay: 0.4 });

    tl.to(evenChars, {
      yPercent: -300,
      rotateX: -360,
      duration: 1,
      ease: "power2.inOut",
      stagger: 0.03,
    })
      .to(
        oddChars,
        {
          yPercent: 300,
          rotateX: 360,
          duration: 1,
          ease: "power2.inOut",
          stagger: 0.03,
        },
        "<"
      )
      .to(
        chars,
        {
          yPercent: 0,
          rotateX: 0,
          duration: 0.45,
          ease: "back.out(2)",
          stagger: 0.05,
        },
        "+=0.05"
      )
      .to({}, { duration: 1.2 })
      .to(
        evenChars,
        {
          yPercent: 200,
          rotateX: 180,
          duration: 0.45,
          ease: "power2.in",
          stagger: { each: 0.02, from: "end" },
        },
        "+=0.05"
      )
      .to(
        oddChars,
        {
          yPercent: -200,
          rotateX: -180,
          duration: 0.45,
          ease: "power2.in",
          stagger: { each: 0.02, from: "end" },
        },
        "<"
      );

    return () => {
      tl.kill();
    };
  }, [activeSection]);

  const sections = [
    {
      title: "Low-friction Onboarding",
      content: (
        <div className="w-full lg:mt-0 mt-36 mb-9 max-w-md mx-auto">
          <div className="relative w-full max-w-md p-4 flex flex-col items-center">
            <div className="relative bg-gradient-to-b from-[#ffffff] to-[#ffffff]/20 rounded-[2rem] w-[250px] h-[500px] flex flex-col items-center justify-start shadow-[0_0_50px_rgba(255,255,255,0.2)]">
              <div className="absolute top-2 w-[70px] h-[10px] bg-black rounded-full opacity-80" />
              <h2 className="signup-heading text-center text-3xl font-extrabold mt-12 text-black overflow-hidden">
                {"SIGN UP".split("").map((char, index) => (
                  <span
                    key={index}
                    className="char"
                    style={{ display: "inline-block" }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </h2>
            </div>

            <div className="absolute top-[130px] bg-[#070025]/80 backdrop-blur-xl rounded-xl border shadow-[0_0_25px_rgba(75,0,255,0.6)] px-8 py-6 w-[320px]">
              <p className="text-sm text-gray-200 mb-4">
                Don't have an account?{" "}
                <span className="text-white">Create now!</span>
              </p>

              <input
                type="text"
                placeholder="Username"
                className="w-full bg-transparent border border-gray-500 rounded-md px-3 py-2 text-sm mb-3 focus:outline-none focus:border-[#4b00ff]"
                suppressHydrationWarning
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-transparent border border-gray-500 rounded-md px-3 py-2 text-sm mb-3 focus:outline-none focus:border-[#4b00ff]"
                suppressHydrationWarning
              />

              <div className="flex items-center gap-2 text-xs mb-4">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember" className="text-gray-300">
                  Remember Me
                </label>
              </div>
              <div className="flex justify-center">
                <button
                  suppressHydrationWarning
                  className="w-1/2 bg-[#00FF5A] text-black font-semibold py-2 rounded-full shadow-lg hover:bg-[#00e652] transition-all"
                >
                  Sign Up
                </button>
              </div>
            </div>

            <div className="absolute bottom-[30px] right-0 flex flex-col items-center bg-[#070025]/80 backdrop-blur-lg px-4 py-2 rounded-lg border border-[#4b00ff] shadow-[0_0_20px_rgba(75,0,255,0.5)]">
              <p className="text-sm text-gray-300">or sign up with</p>
              <div className="flex mx-10">
                <button
                  suppressHydrationWarning
                  className="p-2 rounded-full hover:scale-110 transition-transform"
                >
                  <FaGoogle size={20} />
                </button>
                <button
                  suppressHydrationWarning
                  className="p-2 rounded-full hover:scale-110 transition-transform"
                >
                  <FaFacebook size={20} color="#1877F2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Voice & Video Assist",
      content: (
        <div className="flex gap-8 mt-28 lg:mt-0 items-end mb-10 justify-center">
          <div className="w-52 h-[400px] lg:w-72 lg:h-[520px] border-4 border-white/50 bg-gradient-to-b from-[#060041] to-[#000000]/60 rounded-3xl px-4 py-8 shadow-2xl flex flex-col items-center justify-between relative overflow-hidden">
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-8 h-3 bg-black rounded-full"></div>
            <div className="flex-1 flex items-center justify-center">
              <img src="/assets/Group_35.png" alt="image" />
            </div>
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2">Hello User!</h3>
              <p className="text-sm text-gray-300">
                How can I help you today — account info,
                <br />
                bookings, or payments?
              </p>
            </div>

            <div className="relative lg:w-14 lg:h-14 w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping"></div>
              <div className="lg:w-14 lg:h-14 w-10 h-10 lg:p-4 p-0 bg-white rounded-full flex items-center justify-center shadow-lg relative z-10">
                <Mic className="lg:w-10 lg:h-10 w-5 h-5 text-black" />
              </div>
            </div>
          </div>
          <div className="w-40 h-66 bg-red-900 rounded-3xl overflow-hidden shadow-2xl relative">
            <video
              src="/assets/Hailuo_Video_A realistic mobile video call _433313253109002244.mp4"
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </div>
      ),
    },
    {
      title: "Broker Integration",
      content: (
        <div className="relative mt-28 lg:mt-0 flex gap-8 items-end mb-10 justify-center">
          <img
            src="/assets/mobile1.png"
            className="lg:w-[36rem] w-[25rem] h-[400px] lg:h-[500px] relative z-0"
            alt="mobile"
          />
          <img
            src="/assets/d9defec61295665d908f25f7776d8e6a63b8034c.png"
            className="absolute lg:top-[20px] top-[3rem] z-10 h-[150px] lg:h-[230px] w-auto"
            alt="bull"
          />
          <div className="absolute bottom-0 z-20 lg:-right-12 -right-10">
            <AnimatedCandlesticks />
          </div>
        </div>
      ),
    },
    {
      title: "Compliance-first",
      content: (
        <div className="w-full flex items-center  justify-center lg:h-[80vh] h-[65vh] bg-transparent overflow-hidden relative">
          <img
            src="/assets/mobile2.png"
            alt="tradingchart"
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 lg:max-w-xl w-[25rem]  lg:w-[36rem]  h-[400px] lg:h-[500px] z-0 pointer-events-none"
          />
          <div className="relative z-10">
            <HexagonPuzzle />
          </div>
        </div>
      ),
    },
    {
      title: "Chat-native Trading",
      content: (
        // <div className="relative bg-blue-300 right-36 flex gap-8 items-end mt-20 mb-9 justify-center">
        //   <img
        //     src="/assets/mobile3.png"
        //     className="max-w-xl h-[500px] relative z-0"
        //     alt="mobile"
        //   />
        // </div>
        <ChatNativeTrading />
      ),
    },
  ];

  const icons = [
    { Icon: MessageCircle, label: "Chat" },
    { Icon: Mic, label: "Voice" },
    { Icon: Users, label: "Broker" },
    { Icon: FileText, label: "Docs" },
    { Icon: LogIn, label: "Login" },
  ];

  useEffect(() => {
    sectionsRef.current.forEach((section, i) => {
      if (!section) return;
      gsap.set(section, {
        autoAlpha: i === 0 ? 1 : 0,
        y: 0,
        scale: 1,
        pointerEvents: i === 0 ? "auto" : "none",
      });
    });
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const totalHeight = (sections.length - 1) * window.innerHeight;

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: `+=${totalHeight}`,
      pin: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const newIndex = Math.min(
          sections.length - 1,
          Math.floor(progress * sections.length)
        );
        setActiveSection(newIndex);

        sectionsRef.current.forEach((section, i) => {
          if (!section) return;
          const sectionProgress = progress * sections.length - i;
          if (sectionProgress >= 0 && sectionProgress <= 1) {
            gsap.to(section, {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              pointerEvents: "auto",
              duration: 0.3,
            });
          } else if (sectionProgress < 0) {
            gsap.to(section, {
              autoAlpha: 0,
              y: 100,
              scale: 0.9,
              pointerEvents: "none",
              duration: 0.3,
            });
          } else {
            gsap.to(section, {
              autoAlpha: 0,
              y: -100,
              scale: 0.9,
              pointerEvents: "none",
              duration: 0.3,
            });
          }
        });
      },
    });

    return () => {
      st.kill();
    };
  }, [sections.length]);

  const goToSection = (index: number) => {
    if (index === activeSection) return;

    const prev = sectionsRef.current[activeSection];
    const next = sectionsRef.current[index];
    if (!prev || !next) return;

    gsap.to(prev, {
      autoAlpha: 0,
      y: -100,
      scale: 0.9,
      pointerEvents: "none",
      duration: 0.6,
      ease: "power2.inOut",
    });

    gsap.fromTo(
      next,
      { autoAlpha: 0, y: 100, scale: 0.9 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: "power2.inOut" }
    );

    setActiveSection(index);
  };

  //stop the sidebar render on small screen
  const isSmallScreen = useMediaQuery({ maxWidth: 767 });

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        className="relative w-full mx-auto h-screen overflow-hidden"
      >
        {/* blur background */}
        {!isSmallScreen && (
          <div className=" w-full h-screen grid place-items-center">
            <div className=" w-[80rem] h-[90vh] rounded-3xl"></div>
          </div>
        )}
        {sections.map((section, i) => (
          <div
            key={i}
            ref={(el) => {
              sectionsRef.current[i] = el!;
            }}
            className=" absolute inset-0 w-full h-screen flex items-center justify-center"
            style={{ opacity: 0, pointerEvents: "none" }}
          >
            

            <div className=" relative z-10 w-full h-[90vh] flex flex-col">
              <div className="whitespace-nowrap w-full flex  lg:left-32 left-4 relative top-4 p-2">
                <h1 className="lg:text-3xl text-lg text-white ">{section.title}</h1>
              </div>
              <div className="flex-1 ">
                <div className="w-full lg:h-full h-[35rem] grid place-items-center">
                  {section.content}
                </div>
              </div>
            </div>
          </div>
        ))}
        {!isSmallScreen && (
          <div className="fixed right-[12%] top-1/2 transform -translate-y-1/2 flex flex-col gap-8 z-50">
            {icons.map((item, i) => {
              const isActive = i === activeSection;
              const Icon = item.Icon;
              return (
                <div
                  key={i}
                  className="relative transition-all duration-700 ease-out cursor-pointer"
                  style={{
                    transform: isActive ? "scale(1.4)" : "scale(1)",
                    opacity: isActive ? 1 : 0.4,
                  }}
                  onClick={() => goToSection(i)}
                >
                  <div className="relative w-14 h-14 transition-all duration-700">
                    {isActive ? (
                      <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#CF0CF6] to-[#2226FF] p-[2px]">
                        <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full rounded-full bg-blue-900/30 border border-blue-500/30 flex items-center justify-center hover:border-blue-400/50">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    )}
                  </div>

                  {isActive && (
                    <>
                      <div className="absolute inset-0 rounded-full bg-blue-500/30 animate-ping"></div>
                      <div className="absolute -inset-3 rounded-full border-2 border-blue-400/50 animate-pulse"></div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes ping {
          75%,
          100% {
            transform: scale(1.6);
            opacity: 0;
          }
        }
        .animate-ping {
          animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default Features;
