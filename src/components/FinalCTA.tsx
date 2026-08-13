"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 md:py-48 bg-noir-950 overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-coffee-500/30"
            style={{
              left: `${5 + i * 8}%`,
              top: `${10 + (i % 4) * 22}%`,
            }}
            animate={{
              y: [-30, 30, -30],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 4 + i * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/coffee-frames/ezgif-frame-060.jpg"
          alt=""
          className="w-full h-full object-cover opacity-15"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir-950 via-noir-950/80 to-noir-950" />
      </div>

      <div ref={ref} className="relative max-w-4xl mx-auto px-6 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <h2 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl lg:text-9xl font-medium leading-[0.9] mb-8">
            YOUR NEXT CUP
            <br />
            <span className="shimmer-text">STARTS HERE.</span>
          </h2>

          <p className="text-white/30 text-sm md:text-base mb-10 max-w-md mx-auto">
            Discover the full Noir collection and find your perfect brew.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              document
                .querySelector("#shop")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-magnetic px-10 py-4 bg-white text-noir-950 text-xs tracking-[0.2em] uppercase font-medium rounded-full hover:bg-amber-light transition-colors"
          >
            Explore The Collection
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
