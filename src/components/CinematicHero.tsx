"use client";

import React, { useState } from "react";
import ScrollVideo from "./ScrollVideo";
import { motion, useScroll, useTransform } from "framer-motion";

interface CinematicHeroProps {
  onLoadProgress: (progress: number) => void;
  onReady: () => void;
}

export default function CinematicHero({ onLoadProgress, onReady }: CinematicHeroProps) {
  const { scrollY } = useScroll();
  
  // Fade out text as user scrolls down
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const y = useTransform(scrollY, [0, 300], [0, -50]);
  
  // Scroll indicator fade
  const indicatorOpacity = useTransform(scrollY, [0, 100], [1, 0]);

  return (
    <section id="hero" className="relative bg-black w-full text-white">
      {/* Background Video Canvas & LHS Text wrapped together */}
      <ScrollVideo onLoadProgress={onLoadProgress} onReady={onReady}>
        <motion.div 
          className="text-left w-full max-w-xl"
          style={{ opacity, y }}
        >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6 uppercase">
              Coffee,<br />Reimagined.
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 font-light">
              Scroll to experience the craft.
            </p>
          </motion.div>
          
          {/* Scroll Indicator */}
          <motion.div 
            className="mt-16 flex flex-col items-start"
            style={{ opacity: indicatorOpacity }}
          >
            <span className="text-sm tracking-[0.2em] text-gray-400 mb-4 uppercase">Scroll to explore</span>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-px h-16 bg-gradient-to-b from-gray-400 to-transparent ml-2"
            />
          </motion.div>
      </ScrollVideo>
    </section>
  );
}
