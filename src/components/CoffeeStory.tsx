"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CoffeeStory() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="coffee" className="relative py-32 md:py-48 overflow-hidden bg-noir-950">
      {/* Subtle radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-coffee-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[10px] tracking-[0.5em] text-amber-gold/50 uppercase mb-4"
            >
              The Experience
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl font-medium leading-[1] mb-6 md:mb-8"
            >
              NOT JUST
              <br />
              <span className="text-coffee-400">COFFEE.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-white/40 text-sm md:text-base leading-relaxed max-w-md"
            >
              Every bean carries a story. Every pour creates a moment. We
              don&apos;t just roast coffee — we craft experiences that awaken
              your senses and elevate your day.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-8 flex gap-12"
            >
              {[
                { value: "12+", label: "Origins" },
                { value: "98°", label: "Precision" },
                { value: "100%", label: "Arabica" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl text-amber-gold">
                    {stat.value}
                  </div>
                  <div className="text-[10px] tracking-[0.2em] text-white/30 uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="/hero-splash.png"
                alt="Premium coffee splash"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir-950/60 to-transparent" />
            </div>
            {/* Glow accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-coffee-500/20 rounded-full blur-[60px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
