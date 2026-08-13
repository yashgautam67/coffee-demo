"use client";

import { useRef, useState, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import Tilt from "react-parallax-tilt";

const coffeeTypes = [
  { name: "Espresso", basePrice: 4.5 },
  { name: "Americano", basePrice: 5.0 },
  { name: "Cappuccino", basePrice: 5.5 },
  { name: "Latte", basePrice: 6.0 },
];

const sizes = [
  { name: "Small", label: "S", multiplier: 1 },
  { name: "Medium", label: "M", multiplier: 1.3 },
  { name: "Large", label: "L", multiplier: 1.6 },
];

const milks = ["No Milk", "Whole Milk", "Oat Milk", "Almond Milk"];
const sweetness = ["None", "Low", "Medium", "High"];

export default function CoffeeCustomizer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const addItem = useCartStore((s) => s.addItem);

  const [selectedCoffee, setSelectedCoffee] = useState(0);
  const [selectedSize, setSelectedSize] = useState(1);
  const [selectedMilk, setSelectedMilk] = useState(0);
  const [selectedSweet, setSelectedSweet] = useState(0);

  const price = useMemo(() => {
    const base = coffeeTypes[selectedCoffee].basePrice;
    const multiplier = sizes[selectedSize].multiplier;
    const milkAdd = selectedMilk > 0 ? 0.5 : 0;
    return (base * multiplier + milkAdd).toFixed(2);
  }, [selectedCoffee, selectedSize, selectedMilk]);

  const handleAddToCart = () => {
    const coffee = coffeeTypes[selectedCoffee];
    const size = sizes[selectedSize];
    const milk = milks[selectedMilk];
    const sweet = sweetness[selectedSweet];
    addItem({
      id: `custom-${coffee.name}-${size.name}-${milk}-${sweet}`,
      name: `${coffee.name} (${size.name})`,
      price: parseFloat(price),
      image: "/coffee-frames/ezgif-frame-120.jpg",
      details: `${milk} · Sweetness: ${sweet}`,
    });
  };

  return (
    <section className="relative py-32 md:py-48 bg-noir-950">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div ref={ref} className="max-w-5xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[10px] tracking-[0.5em] text-amber-gold/50 uppercase mb-4">
            Make It Yours
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl font-medium">
            CUSTOMIZE
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-10 md:gap-16 items-center"
        >
          {/* Preview */}
          <div className="relative flex items-center justify-center">
            <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} perspective={1000} scale={1.05} transitionSpeed={1000} glareEnable={true} glareMaxOpacity={0.2} glareColor="#ffffff" glarePosition="all" glareBorderRadius="9999px" className="relative w-64 h-64 md:w-80 md:h-80 transform-style-3d">
              <motion.div
                className="w-full h-full rounded-full overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
                animate={{ rotate: selectedCoffee * 5 }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="/coffee-frames/ezgif-frame-120.jpg"
                  alt="Custom coffee preview"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>
              {/* Price overlay */}
              <motion.div
                key={price}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ transform: "translateZ(80px) translateX(-50%)" }}
                className="absolute -bottom-4 left-1/2 bg-noir-800 border border-white/10 rounded-full px-6 py-2 shadow-2xl"
              >
                <span className="font-[family-name:var(--font-playfair)] text-2xl text-amber-gold">
                  ${price}
                </span>
              </motion.div>
            </Tilt>
          </div>

          {/* Options */}
          <div className="space-y-8">
            {/* Coffee type */}
            <div>
              <label className="text-[10px] tracking-[0.3em] text-white/30 uppercase mb-3 block">
                Coffee
              </label>
              <div className="grid grid-cols-2 gap-2">
                {coffeeTypes.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedCoffee(i)}
                    className={`px-4 py-3 rounded-xl text-xs tracking-wider uppercase transition-all duration-300 border ${
                      selectedCoffee === i
                        ? "bg-coffee-500/20 border-coffee-500/50 text-white"
                        : "bg-noir-800/50 border-white/5 text-white/40 hover:border-white/10"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <label className="text-[10px] tracking-[0.3em] text-white/30 uppercase mb-3 block">
                Size
              </label>
              <div className="flex gap-3">
                {sizes.map((s, i) => (
                  <button
                    key={s.name}
                    onClick={() => setSelectedSize(i)}
                    className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-xl text-xs transition-all duration-300 border ${
                      selectedSize === i
                        ? "bg-coffee-500/20 border-coffee-500/50 text-white"
                        : "bg-noir-800/50 border-white/5 text-white/40 hover:border-white/10"
                    }`}
                  >
                    <span className="text-lg font-medium">{s.label}</span>
                    <span className="tracking-wider uppercase">{s.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Milk */}
            <div>
              <label className="text-[10px] tracking-[0.3em] text-white/30 uppercase mb-3 block">
                Milk
              </label>
              <div className="grid grid-cols-2 gap-2">
                {milks.map((m, i) => (
                  <button
                    key={m}
                    onClick={() => setSelectedMilk(i)}
                    className={`px-4 py-2.5 rounded-xl text-xs tracking-wider uppercase transition-all duration-300 border ${
                      selectedMilk === i
                        ? "bg-coffee-500/20 border-coffee-500/50 text-white"
                        : "bg-noir-800/50 border-white/5 text-white/40 hover:border-white/10"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Sweetness */}
            <div>
              <label className="text-[10px] tracking-[0.3em] text-white/30 uppercase mb-3 block">
                Sweetness
              </label>
              <div className="grid grid-cols-4 gap-2">
                {sweetness.map((s, i) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSweet(i)}
                    className={`px-3 py-2.5 rounded-xl text-xs tracking-wider uppercase transition-all duration-300 border ${
                      selectedSweet === i
                        ? "bg-coffee-500/20 border-coffee-500/50 text-white"
                        : "bg-noir-800/50 border-white/5 text-white/40 hover:border-white/10"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to cart */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="btn-magnetic w-full flex items-center justify-center gap-3 py-4 bg-white text-noir-950 text-xs tracking-[0.2em] uppercase font-medium rounded-full hover:bg-amber-light transition-colors"
            >
              <ShoppingBag size={16} />
              Add to Cart — ${price}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
