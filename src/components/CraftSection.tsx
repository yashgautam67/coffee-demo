"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Tilt from "react-parallax-tilt";

const steps = [
  {
    num: "01",
    title: "SELECT",
    desc: "Hand-picked from the world's finest growing regions. Only the top 2% of beans make the cut.",
  },
  {
    num: "02",
    title: "ROAST",
    desc: "Small-batch precision roasting at exact temperatures to unlock each bean's unique character.",
  },
  {
    num: "03",
    title: "GRIND",
    desc: "Ground to the perfect consistency moments before brewing. Freshness is everything.",
  },
  {
    num: "04",
    title: "BREW",
    desc: "Expertly extracted using methods refined over generations. Science meets artistry.",
  },
  {
    num: "05",
    title: "POUR",
    desc: "The final ritual. Every pour is a performance, every cup a masterpiece.",
  },
];

export default function CraftSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="craft" className="relative py-32 md:py-48 bg-noir-950">
      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 md:mb-32"
        >
          <p className="text-[10px] tracking-[0.5em] text-amber-gold/50 uppercase mb-4">
            The Process
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl font-medium">
            FROM BEAN
            <br />
            <span className="text-coffee-400">TO CUP</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 md:-translate-x-[0.5px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-16 mb-20 md:mb-28 last:mb-0 ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Number + line marker */}
              <div
                className={`flex-1 ${
                  i % 2 === 1 ? "md:text-left" : "md:text-right"
                }`}
              >
                <span className="font-[family-name:var(--font-playfair)] text-7xl md:text-9xl text-white/[0.03] font-medium leading-none">
                  {step.num}
                </span>
              </div>

              {/* Center dot */}
              <div className="hidden md:flex w-3 h-3 rounded-full bg-coffee-500 border-2 border-noir-950 relative z-10 shrink-0 shadow-[0_0_20px_rgba(154,91,50,0.3)]" />

              {/* Content */}
              <div className="flex-1">
                <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} perspective={1000} scale={1.05} transitionSpeed={1000} glareEnable={true} glareMaxOpacity={0.1} glareColor="#ffffff" glarePosition="all" className="bg-noir-800/20 p-8 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-sm max-w-lg transform-style-3d">
                  <h3 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl mb-3 tracking-wide text-amber-gold" style={{ transform: "translateZ(30px)" }}>
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-sm md:text-base leading-relaxed" style={{ transform: "translateZ(20px)" }}>
                    {step.desc}
                  </p>
                </Tilt>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
