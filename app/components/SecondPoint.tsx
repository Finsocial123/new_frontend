"use client";

import React from 'react';
import { motion } from "framer-motion";

const SecondPoint = () => {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-end px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: false, amount: 0.2 }}
          className="max-w-4xl text-white text-right"
        >
          <motion.div
            className="text-2xl md:text-3xl mb-4 text-gray-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            02.
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          >
            Discover Hidden Stories
          </motion.h1>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl mb-8 text-blue-200 font-light"
          >
            beneath the surface of our changing world.
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8"
          >
            Explore untold narratives that reveal the interconnected nature of our global ecosystem.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default SecondPoint;