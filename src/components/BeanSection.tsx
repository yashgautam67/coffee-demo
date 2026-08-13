"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const beans = [
  {
    name: "Arabica",
    origin: "Ethiopia",
    altitude: "1500-2200m",
    flavor: "Fruity, Floral, Sweet",
    body: "Medium",
    description:
      "The crown jewel of coffee. Grown in the highlands of Ethiopia, our Arabica beans offer complex fruity and floral notes.",
    color: "#9A5B32",
  },
  {
    name: "Robusta",
    origin: "Vietnam",
    altitude: "200-800m",
    flavor: "Bold, Earthy, Chocolate",
    body: "Full",
    description:
      "Pure intensity. Vietnamese Robusta delivers an unmatched bold character with deep earthy chocolate undertones.",
    color: "#6B3E24",
  },
  {
    name: "Single Origin",
    origin: "Colombia",
    altitude: "1200-1800m",
    flavor: "Caramel, Nutty, Citrus",
    body: "Medium-Full",
    description:
      "A singular expression of terroir. Colombian single origin brings together caramel sweetness with bright citrus acidity.",
    color: "#C9A96E",
  },
];

export default function BeanSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeBean, setActiveBean] = useState<number | null>(null);

  return (
    <section id="beans" className="relative py-32 md:py-48 bg-noir-900">
      {/* Dynamic background glow based on active bean */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[200px] pointer-events-none transition-colors duration-700"
        style={{
          backgroundColor:
            activeBean !== null
              ? `${beans[activeBean].color}15`
              : "rgba(59,33,21,0.05)",
        }}
      />

      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="text-[10px] tracking-[0.5em] text-amber-gold/50 uppercase mb-4">
            Our Selection
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl font-medium">
            THE BEANS
          </h2>
        </motion.div>

        {/* Bean cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {beans.map((bean, i) => (
            <motion.div
              key={bean.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              onMouseEnter={() => setActiveBean(i)}
              onMouseLeave={() => setActiveBean(null)}
              className="group relative bg-noir-800/50 border border-white/5 rounded-2xl p-8 md:p-10 cursor-pointer transition-all duration-500 hover:border-white/10 hover:bg-noir-800/80"
              style={{
                transform:
                  activeBean === i ? "translateY(-8px)" : "translateY(0)",
                transition: "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              }}
            >
              {/* Bean visual */}
              <div className="relative w-20 h-20 mx-auto mb-8">
                <motion.div
                  className="w-full h-full rounded-full"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${bean.color}, ${bean.color}44)`,
                    boxShadow:
                      activeBean === i
                        ? `0 0 40px ${bean.color}30`
                        : "none",
                  }}
                  animate={
                    activeBean === i
                      ? { scale: 1.15, rotate: 10 }
                      : { scale: 1, rotate: 0 }
                  }
                  transition={{ duration: 0.4 }}
                />
              </div>

              {/* Info */}
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl text-center mb-2">
                {bean.name}
              </h3>
              <p className="text-center text-[10px] tracking-[0.3em] text-amber-gold/60 uppercase mb-6">
                {bean.origin}
              </p>

              {/* Details (always visible but opacity animated) */}
              <div
                className="space-y-3 transition-opacity duration-500"
                style={{ opacity: activeBean === i ? 1 : 0.4 }}
              >
                {[
                  { label: "Altitude", value: bean.altitude },
                  { label: "Flavor", value: bean.flavor },
                  { label: "Body", value: bean.body },
                ].map((detail) => (
                  <div
                    key={detail.label}
                    className="flex justify-between text-xs"
                  >
                    <span className="text-white/30 tracking-wider uppercase">
                      {detail.label}
                    </span>
                    <span className="text-white/60">{detail.value}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-white/30 text-xs leading-relaxed text-center transition-all duration-500 group-hover:text-white/50">
                {bean.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
