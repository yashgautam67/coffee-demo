"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import Tilt from "react-parallax-tilt";

export default function SignatureProduct() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = () => {
    addItem({
      id: "signature-blend",
      name: "The Signature Blend",
      price: 34.0,
      image: "/coffee-frames/ezgif-frame-200.jpg",
    });
  };

  return (
    <section id="shop" className="relative py-32 md:py-48 bg-noir-900">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-coffee-700/10 rounded-full blur-[150px] pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[10px] tracking-[0.5em] text-amber-gold/50 uppercase mb-4">
            Featured Product
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl font-medium">
            THE SIGNATURE
          </h2>
        </motion.div>

        {/* Product card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="max-w-4xl mx-auto"
        >
          <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} perspective={1000} scale={1.02} transitionSpeed={1000} glareEnable={true} glareMaxOpacity={0.15} glareColor="#ffffff" glarePosition="all" glareBorderRadius="1.5rem" className="transform-style-3d">
            <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center bg-noir-800/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 transition-all duration-500 shadow-2xl shadow-black hover:shadow-amber-gold/10 transform-style-3d">
            {/* Product image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-noir-950 shadow-2xl" style={{ transform: "translateZ(50px)" }}>
              <motion.img
                src="/coffee-frames/ezgif-frame-200.jpg"
                alt="The Signature Blend - Premium dark roast coffee"
                className="w-full h-full object-cover"
                animate={
                  isHovered
                    ? { scale: 1.05, rotate: 2 }
                    : { scale: 1, rotate: 0 }
                }
                transition={{ duration: 0.6 }}
                loading="lazy"
              />
              {/* Hover glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-coffee-500/20 to-transparent"
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              />
            </div>

            {/* Product info */}
            <div>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-amber-gold text-amber-gold"
                  />
                ))}
                <span className="text-xs text-white/40 ml-2">(247)</span>
              </div>

              <h3 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl mb-3">
                The Signature Blend
              </h3>

              <p className="text-white/40 text-sm leading-relaxed mb-6">
                Our masterpiece. A meticulously crafted blend that balances
                depth, sweetness, and complexity. Dark-roasted to perfection
                for a velvety, full-bodied experience.
              </p>

              {/* Details */}
              <div className="space-y-3 mb-8">
                {[
                  { label: "Roast Level", value: "Dark" },
                  { label: "Origin", value: "Ethiopia & Colombia" },
                  {
                    label: "Flavor Notes",
                    value: "Dark Chocolate · Caramel · Roasted Nuts",
                  },
                  { label: "Weight", value: "250g / 8.8oz" },
                ].map((detail) => (
                  <div
                    key={detail.label}
                    className="flex justify-between text-xs border-b border-white/5 pb-2"
                  >
                    <span className="text-white/30 tracking-wider uppercase">
                      {detail.label}
                    </span>
                    <span className="text-white/60">{detail.value}</span>
                  </div>
                ))}
              </div>

              {/* Price & CTA */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-[family-name:var(--font-playfair)] text-3xl text-amber-gold">
                    $34
                  </span>
                  <span className="text-white/30 text-sm">.00</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddToCart}
                  className="btn-magnetic flex items-center gap-3 px-8 py-3.5 bg-coffee-500 text-white text-xs tracking-[0.2em] uppercase font-medium rounded-full hover:bg-coffee-400 transition-colors"
                >
                  <ShoppingBag size={16} />
                  Add to Cart
                </motion.button>
              </div>
            </div>
          </div>
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
}
