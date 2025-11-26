import React, { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const BeforeJourney = () => {
  const [activeSection, setActiveSection] = useState('Corporate Overview')
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLDivElement>(null)
  const dashboardRef = useRef<HTMLDivElement>(null)
  const sidebarRef = useRef<HTMLDivElement>(null)
  const mainContentRef = useRef<HTMLDivElement>(null)
  const corporateNewsRef = useRef<HTMLDivElement>(null)

useEffect(() => {
    // Carousel auto-rotation
    const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % 3)
    }, 3000)

    return () => clearInterval(interval)
}, [])

useEffect(() => {
    if (typeof window === 'undefined') return

    // Configure GSAP for smooth performance
    gsap.config({ 
        force3D: true,
        nullTargetWarn: false 
    })

    let ctx = gsap.context(() => {
        // Initial setup
        gsap.set(taglineRef.current, { opacity: 0, y: 30 })
        gsap.set(dashboardRef.current, { 
            opacity: 0, 
            scale: 0.1, 
            transformOrigin: "center center",
            force3D: true
        })

        // Full scroll timeline with motion graphics
        gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=500%",
                scrub: 1.2,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                fastScrollEnd: true,
            },
        })
            // Section 1: Tagline reveal (0% to 33%)
            .to(taglineRef.current, {
                opacity: 1,
                y: 0,
                duration: 1.5,
                ease: "power2.out"
            })
            
            // Section 2: Tagline stays (33% to 50%)
            .to({}, { duration: 2 })
            
            // Section 3: Transform to dashboard (50% to 75%)
            .to(taglineRef.current, {
                opacity: 0,
                scale: 0.5,
                duration: 2,
                ease: "power2.inOut"
            })
            .to(dashboardRef.current, {
                opacity: 1,
                scale: 1,
                duration: 3,
                ease: "power2.out"
            }, "-=1")
            
            // Section 4: Dashboard stays visible (75% to 90%)
            .to({}, { duration: 2 })
            
            // Section 5: Dashboard fades out (90% to 100%)
            .to(dashboardRef.current, {
                opacity: 0,
                scale: 0.9,
                y: -20,
                duration: 1.5,
                ease: "power2.inOut"
            })

    }, containerRef)

    return () => {
        ctx.revert()
    }
}, [])

  

  

  

  return (
    <>
      <style jsx>{`
        html {
          scroll-behavior: smooth;
        }
        
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        body {
          overscroll-behavior: none;
        }
        
        .logo-glow {
          filter: drop-shadow(0 0 20px rgba(59, 130, 246, 0.5));
        }
        
        .smooth-container {
          will-change: transform;
          transform: translateZ(0);
          backface-visibility: hidden;
          perspective: 1000px;
        }
      `}</style>
      
      <div ref={containerRef} className="relative bg-white h-screen  overflow-hidden smooth-container">
        {/* <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute w-full h-full object-cover opacity-50"
          style={{ filter: 'brightness(0.4)' }}
        >
          <source src="/galaxyVideo.mp4" type="video/mp4" />
        </video> */}
        {/* Logo - First state */}
        {/* Removed logo and welcome text as requested */}


        {/* Dashboard Layout - Final state */}
        <div ref={dashboardRef} className="absolute inset-0  text-white flex items-center justify-center p-4">
          {/* <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute w-full h-full object-cover opacity-50"
            style={{ filter: 'brightness(0.4)' }}
          >
            <source src="/galaxyVideo.mp4" type="video/mp4" />
          </video> */}
          <div className="w-10/12 h-5/6  rounded-3xl flex overflow-hidden backdrop-blur-lg">
          
            {/* Left Sidebar Navigation */}
            <div ref={sidebarRef} className="w-80 bg-white border-r border-gray-700/40 p-6 flex flex-col">
              <div className="mb-8">
                <div className="flex items-center mb-6">
                  <h1 className="text-xl font-bold text-white">FinSocial</h1>
                </div>
              </div>
              
              <div className="mb-8">
                <h2 className="text-white text-xs mb-4">TABLE OF CONTENTS</h2>
                <nav>
                  <ul className="">
                    <li>
                      <a
                        href="/products"
                        className="group text-white font-bold hover:text-white text-2xl transition-all duration-300 ease-out block relative"
                        onMouseEnter={e => {
                          const siblings = (e.currentTarget.parentElement?.parentElement?.children || []);
                          Array.from(siblings).forEach(li => {
                            if (li !== e.currentTarget.parentElement) {
                              (li as HTMLElement).style.filter = 'blur(3px)';
                            }
                          });
                        }}
                        onMouseLeave={e => {
                          const siblings = (e.currentTarget.parentElement?.parentElement?.children || []);
                          Array.from(siblings).forEach(li => {
                            (li as HTMLElement).style.filter = '';
                          });
                        }}
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300 ease-out inline-block relative">
                          Products
                        </span>
                      </a>
                    </li>
                    

                    <li>
                      <a
                        href="/"
                        className="group text-white font-bold hover:text-white text-2xl transition-all duration-300 ease-out block relative"
                        onMouseEnter={e => {
                          const siblings = (e.currentTarget.parentElement?.parentElement?.children || []);
                          Array.from(siblings).forEach(li => {
                            if (li !== e.currentTarget.parentElement) {
                              (li as HTMLElement).style.filter = 'blur(3px)';
                            }
                          });
                        }}
                        onMouseLeave={e => {
                          const siblings = (e.currentTarget.parentElement?.parentElement?.children || []);
                          Array.from(siblings).forEach(li => {
                            (li as HTMLElement).style.filter = '';
                          });
                        }}
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300 ease-out inline-block relative">
                          HindAI [coming Soon]
                        </span>
                      </a>
                    </li>
                    <li>
                     <a
                        href="/investor"
                        className="group text-white font-bold hover:text-white text-2xl transition-all duration-300 ease-out block relative"
                        onMouseEnter={e => {
                          const siblings = (e.currentTarget.parentElement?.parentElement?.children || []);
                          Array.from(siblings).forEach(li => {
                            if (li !== e.currentTarget.parentElement) {
                              (li as HTMLElement).style.filter = 'blur(3px)';
                            }
                          });
                        }}
                        onMouseLeave={e => {
                          const siblings = (e.currentTarget.parentElement?.parentElement?.children || []);
                          Array.from(siblings).forEach(li => {
                            (li as HTMLElement).style.filter = '';
                          });
                        }}
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300 ease-out inline-block relative">
                          Investors
                        </span>
                      </a>
                    </li>
                    <li>
                     <a
                        href="/pluge-ai"
                        className="group text-white font-bold hover:text-white text-2xl transition-all duration-300 ease-out block relative"
                        onMouseEnter={e => {
                          const siblings = (e.currentTarget.parentElement?.parentElement?.children || []);
                          Array.from(siblings).forEach(li => {
                            if (li !== e.currentTarget.parentElement) {
                              (li as HTMLElement).style.filter = 'blur(3px)';
                            }
                          });
                        }}
                        onMouseLeave={e => {
                          const siblings = (e.currentTarget.parentElement?.parentElement?.children || []);
                          Array.from(siblings).forEach(li => {
                            (li as HTMLElement).style.filter = '';
                          });
                        }}
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300 ease-out inline-block relative">
                          Pluge Ai
                        </span>
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>


               <div className=''>
                        <a href="/investor" className="group text-white hover:text-white text-xs transition-all duration-300 ease-out block ">
                        <span className="group-hover:translate-x-2 transition-transform duration-300 ease-out inline-block relative">
                           Trading Platform [coming Soon]
                        </span>
                        </a>
                        <a href="/contact" className="group text-white hover:text-white text-xs transition-all duration-300 ease-out block">
                        <span className="group-hover:translate-x-2 transition-transform duration-300 ease-out inline-block relative">
                          Contact
                        </span>
                      </a>
                      </div>
              
              {/* Newsletter Section */}
              <div className="mt-auto">
                <h3 className="text-white text-sm font-bold mb-6 uppercase tracking-wider">SIGN UP FOR NEWSLETTER</h3>
                <div className="flex items-center space-x-4">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="flex-1 bg-transparent border-b border-gray-500 pb-2 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors text-sm"
                  />
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <button className="text-white text-sm hover:text-gray-300 transition-colors">
                      Sign up
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div ref={mainContentRef} className="flex-1 p-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4 text-white">Product Demo</h2>
                <p className="text-gray-400 text-xl">Experience our advanced trading platform</p>
              </div>

              {/* Browser-like container with carousel */}
              <div className="bg-gray-900/50 rounded-xl overflow-hidden">
                {/* Browser header */}
                <div className="bg-gray-800/50 px-4 py-3 flex items-center border-b border-gray-700">
                  <div className="flex space-x-2 mr-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="text-gray-400 text-sm">trading.finsocial.ai</div>
                </div>
                
                {/* Content Carousel */}
                <div className="relative h-96">
                  {/* Slide 1: System Monitoring */}
                  <div className={`absolute inset-0 p-10 transition-opacity duration-500 ${currentSlide === 0 ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="text-center mb-12">
                      <h3 className="text-4xl font-bold mb-6 text-white">System Monitoring</h3>
                      <p className="text-gray-400 text-xl">AI-Powered Insights</p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-12 mb-16">
                      <div className="text-center">
                        <div className="w-6 h-6 border-2 border-white rounded-full mx-auto mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Smart Alerts</h4>
                        <p className="text-gray-400 text-sm">Real-time notifications</p>
                      </div>
                      <div className="text-center">
                        <div className="w-5 h-5 bg-blue-400 rounded-full mx-auto mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Predictive Analysis</h4>
                        <p className="text-gray-400 text-sm">Future market trends</p>
                      </div>
                      <div className="text-center">
                        <div className="w-5 h-5 bg-blue-400 rounded-full mx-auto mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Auto Scaling</h4>
                        <p className="text-gray-400 text-sm">Dynamic resource allocation</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex space-x-3">
                        <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                        <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                      </div>
                      <div className="text-right">
                        <div className="text-green-400 text-5xl font-bold">98.99%</div>
                        <div className="text-gray-400 text-base">System Uptime</div>
                      </div>
                    </div>
                  </div>

                  {/* Slide 2: Portfolio Analytics */}
                  <div className={`absolute inset-0 p-10 transition-opacity duration-500 ${currentSlide === 1 ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="text-center mb-12">
                      <h3 className="text-4xl font-bold mb-6 text-white">Portfolio Analytics</h3>
                      <p className="text-gray-400 text-xl">Real-time Performance Tracking</p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-12 mb-16">
                      <div className="text-center">
                        <div className="w-5 h-5 bg-green-400 rounded-full mx-auto mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Risk Assessment</h4>
                        <p className="text-gray-400 text-sm">Portfolio risk analysis</p>
                      </div>
                      <div className="text-center">
                        <div className="w-6 h-6 border-2 border-yellow-400 rounded-full mx-auto mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Market Trends</h4>
                        <p className="text-gray-400 text-sm">Live market insights</p>
                      </div>
                      <div className="text-center">
                        <div className="w-5 h-5 bg-purple-400 rounded-full mx-auto mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Profit Optimization</h4>
                        <p className="text-gray-400 text-sm">Maximize returns</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex space-x-3">
                        <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                        <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                      </div>
                      <div className="text-right">
                        <div className="text-blue-400 text-5xl font-bold">+24.7%</div>
                        <div className="text-gray-400 text-base">Monthly Returns</div>
                      </div>
                    </div>
                  </div>

                  {/* Slide 3: Trading Dashboard */}
                  <div className={`absolute inset-0 p-10 transition-opacity duration-500 ${currentSlide === 2 ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="text-center mb-12">
                      <h3 className="text-4xl font-bold mb-6 text-white">Trading Dashboard</h3>
                      <p className="text-gray-400 text-xl">Advanced Order Management</p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-12 mb-16">
                      <div className="text-center">
                        <div className="w-5 h-5 bg-orange-400 rounded-full mx-auto mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Order Execution</h4>
                        <p className="text-gray-400 text-sm">Lightning-fast trades</p>
                      </div>
                      <div className="text-center">
                        <div className="w-5 h-5 bg-cyan-400 rounded-full mx-auto mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Market Analysis</h4>
                        <p className="text-gray-400 text-sm">Deep market data</p>
                      </div>
                      <div className="text-center">
                        <div className="w-6 h-6 border-2 border-red-400 rounded-full mx-auto mb-4"></div>
                        <h4 className="text-white font-medium text-lg mb-2">Risk Management</h4>
                        <p className="text-gray-400 text-sm">Automated protection</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex space-x-3">
                        <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                        <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                        <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                      </div>
                      <div className="text-right">
                        <div className="text-cyan-400 text-5xl font-bold">1.2ms</div>
                        <div className="text-gray-400 text-base">Execution Speed</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right AI Assistant */}
            <div 
              className="w-80 bg-black border-l border-gray-700/40 p-8 flex flex-col cursor-pointer"
              onClick={() => window.location.href = '/try-hind-ai'}
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-3 text-white">AI Assistant</h3>
                <p className="text-gray-400 text-sm">Type or talk to me in real-time</p>
              </div>
              
              {/* AI Avatar */}
              <div className="text-center mb-8">
                <img 
                  src="/gif.gif" 
                  alt="AI Assistant" 
                  className="w-32 h-32 mx-auto mb-6 rounded-2xl object-cover shadow-lg"
                />
                <div className="bg-blue-600 text-white p-4 rounded-full inline-block shadow-lg">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              
              {/* Chat Messages */}
              <div className="flex-1 space-y-4 mb-6">
                <div className="text-left">
                  <div className="text-gray-300 text-base">Hello 👋</div>
                </div>
                <div className="text-right">
                  <div className="bg-blue-600 text-white p-4 rounded-2xl inline-block text-sm max-w-xs shadow-lg">
                    Hi, I need help
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-gray-300 text-base">Sure!</div>
                </div>
              </div>
              
              {/* Input */}
              <div className="mb-6">
                <input 
                  type="text" 
                  placeholder="Type your text...." 
                  className="w-full bg-gray-800/60 border border-gray-600 rounded-2xl px-4 py-4 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-gray-800 transition-all"
                />
              </div>
              
              {/* Language Selector */}
              <div className="flex items-center justify-center">
                <div className="flex items-center space-x-3 text-gray-400 text-sm bg-gray-800/40 rounded-full px-4 py-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>English</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
            </div>
            
          </>
                  
  )
}

export default BeforeJourney
