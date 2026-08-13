"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function BrandStory() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" className="relative py-32 md:py-48 bg-noir-900 overflow-hidden">
      {/* Large background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span className="font-[family-name:var(--font-playfair)] text-[12rem] md:text-[20rem] text-white/[0.02] font-medium leading-none whitespace-nowrap">
          NOIR
        </span>
      </div>

      <div ref={ref} className="relative max-w-4xl mx-auto px-6 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <p className="text-[10px] tracking-[0.5em] text-amber-gold/50 uppercase mb-6">
            Our Philosophy
          </p>

          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-8xl font-medium leading-[0.95] mb-8">
            MADE FOR
            <br />
            <span className="text-coffee-400">THE MOMENT.</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-white/35 text-sm md:text-lg leading-relaxed max-w-2xl mx-auto mb-12"
        >
          Coffee is more than a beverage. It&apos;s the pause between thoughts.
          The warmth before the world wakes. The ritual that grounds us. At
          Noir, we believe every cup should be a moment worth savoring — an
          experience that transcends the ordinary and touches something deeper.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12"
        >
          {[
            { value: "2019", label: "Founded" },
            { value: "23", label: "Countries" },
            { value: "1M+", label: "Cups Served" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-white/80">
                {stat.value}
              </div>
              <div className="text-[10px] tracking-[0.3em] text-white/20 uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
