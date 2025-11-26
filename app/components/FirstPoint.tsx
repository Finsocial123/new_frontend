"use client";

import React from "react";
import { motion } from "framer-motion";

const sections = [
  { id: "first", number: "01", label: "Careers", path: "/careers" },
  { id: "second", number: "02", label: "Investors", path: "/investor" },
  { id: "third", number: "03", label: "Products", path: "/products" },
  { id: "fourth", number: "04", label: "Contact", path: "/contact" },
];

const FirstPoint = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navigateToPath = (path: string) => {
    window.location.href = path;
  };

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center mt-40"> {/* Added mt-40 for margin-top */}
      {/* Navigation Links with Vertical Line */}
      <div className="relative flex flex-col justify-center space-y-12 px-12">
        {/* Vertical connecting line */}
        <div className="absolute left-6 top-1/2 transform -translate-y-1/2 w-px h-64 bg-gradient-to-b from-transparent via-blue-400 to-transparent"></div>

        {sections.map((section, index) => (
          <motion.button
            key={section.id}
            onClick={() => navigateToPath(section.path)}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            className="relative z-10 flex items-center space-x-6 group cursor-pointer"
          >
            {/* Link content */}
            <div className="flex flex-col items-start">
              <span className="text-xs text-blue-300 font-semibold tracking-wider uppercase">
                {section.number}
              </span>
              <span className="text-lg md:text-xl text-white font-medium group-hover:text-blue-200 transition-colors duration-300">
                {section.label}
              </span>
             
            </div>
            
            {/* Hover effect line */}
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-0 h-px bg-blue-400 group-hover:w-8 transition-all duration-300"></div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default FirstPoint;
