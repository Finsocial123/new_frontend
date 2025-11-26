"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Infinity } from "lucide-react";

const AdvancedFusionModels = () => {
  const [hovered, setHovered] = useState<"llama" | "gemma" | null>(null);

  // Define the common content to render when neither card is hovered
  const DefaultCardContent = ({ title, iconSrc }: { title: string; iconSrc: string; }) => (
    <motion.div
      className="flex flex-col items-center justify-center w-full h-full gap-6 p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      key="default-content"
    >
      <img 
        src={iconSrc}
        alt={`${title} Icon`}
        // Adjust icon size for mobile vs desktop default view
        className="w-20 h-20 md:w-35 md:h-25 object-contain"
      />
      <motion.h2 className="text-white text-xl md:text-2xl font-bold">
        {title}
      </motion.h2>
    </motion.div>
  );

  // Define the common content to render when cross-hovered
  const CrossHoverContent = ({ title, description, features }: { title: string, description: string, features: { title: string, text: string }[] }) => (
    <motion.div
      key="cross-hover-desc"
      className="text-white w-full h-full flex flex-col justify-center p-6 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h2 className="text-white text-2xl md:text-3xl font-bold mb-4 md:mb-6">{title}</h2>
      <p className="text-gray-300 text-base md:text-lg mb-6 md:mb-8">{description}</p>
      
      <div className="space-y-3">
        {features.map((feature, index) => (
          <p key={index} className="text-white text-sm md:text-base">
            <span className="font-semibold">{feature.title} :</span> {feature.text}
          </p>
        ))}
      </div>
    </motion.div>
  );

  const LlamaFeatures = [
    { title: "Deep Insight Generation", text: "Diverse data, unified reasoning." },
    { title: "Adaptive Problem Solving", text: "Agile thinking for hard challenges." },
    { title: "Scalable Performance", text: "Engineered for scale and reliability." },
  ];

  const GemmaFeatures = [
    { title: "Deep Insight Generation", text: "Fusion of data, deeper context." },
    { title: "Adaptive Problem Solving", text: "Intuitive intelligence for intricate tasks." },
    { title: "Scalable Performance", text: "Scalable efficiency, Reliable results." },
  ];

  return (
    <div className=" flex flex-col items-center w-full py-7 rounded-3xl relative">
      <div className="absolute inset-0  rounded-3xl"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-0">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-white text-xl md:text-4xl font-semibold mb-8 md:mb-16">
            Advanced Fusion Models
          </h1>
        </div>

        {/* Cards Container: Default flex-col (vertical), md:flex-row (horizontal) */}
        <div className="flex flex-col md:flex-row gap-6 lg:gap-28 justify-center items-center">
        
        {/* LLaMA Card */}
        <motion.div 
          onMouseEnter={() => setHovered("llama")}
          onMouseLeave={() => setHovered(null)}
          // Adjusted height to be fixed/taller on desktop, and min-height for mobile
          className="w-full border border-white/20 max-w-[350px] md:max-w-none md:w-[484px] min-h-[300px] md:h-[524px] backdrop-blur-md rounded-3xl 
            cursor-pointer 
            hover:bg-white/15 hover:border-purple-400/50 hover:shadow-purple-500/25 
            transition-all duration-300 overflow-hidden"
          whileHover={{ scale: 1.02, y: -5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {/* Universal Content Area */}
          <div className="w-full h-full flex flex-col items-center justify-center">
            {hovered === "llama" ? (
              // Self-Hovered: Show large image
              <motion.img
                src="/assets/Landing/fusion1.png"
                alt="Fused LLaMA"
                className="w-full h-full object-cover rounded-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              />
            ) : hovered === "gemma" ? (
              // Cross-Hovered: Show other card's description (Gemma details)
              <CrossHoverContent 
                title="Gemma3 12B"
                description="Built on LLaMA's excellence, Gemma3 12B delivers:"
                features={GemmaFeatures}
              />
            ) : (
              // Default: Show logo and title
              <DefaultCardContent 
                title="Fused LLaMA 70B"
                iconSrc="/assets/Landing/Llama.png"
              />
            )}
          </div>
        </motion.div>

        {/* Gemma Card */}
        <motion.div
          onMouseEnter={() => setHovered("gemma")}
          onMouseLeave={() => setHovered(null)}
          // Adjusted height to be fixed/taller on desktop, and min-height for mobile
          className="w-full border border-white/20 max-w-[350px] md:max-w-none md:w-[484px] min-h-[300px] md:h-[524px] backdrop-blur-md rounded-3xl 
            cursor-pointer 
            hover:bg-white/15 hover:border-blue-400/50 hover:shadow-blue-500/25 
            transition-all duration-300 overflow-hidden"
          whileHover={{ scale: 1.02, y: -5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {/* Universal Content Area */}
          <div className="w-full h-full flex flex-col items-center justify-center">
            {hovered === "gemma" ? (
              // Self-Hovered: Show large image
              <motion.img
                src="/assets/Landing/fusion2.png"
                alt="Gemma"
                className="w-full h-full object-cover rounded-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              />
            ) : hovered === "llama" ? (
              // Cross-Hovered: Show other card's description (LLaMA details)
              <CrossHoverContent 
                title="Fused LLaMA 70B"
                description="Fused LLaMA 70B pushes generative intelligence by:"
                features={LlamaFeatures}
              />
            ) : (
              // Default: Show logo and title
              <DefaultCardContent 
                title="Gemma3 12B"
                iconSrc="/assets/Landing/Gemma.png"
              />
            )}
          </div>
        </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedFusionModels;