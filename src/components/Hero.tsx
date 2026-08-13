"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

const TOTAL_FRAMES = 240;

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const [heroText, setHeroText] = useState({
    title1: "COFFEE,",
    title2: "REIMAGINED.",
    subtitle: "Crafted for the moments that matter. Elevate your daily ritual with our cinematic dark roast collection."
  });

  // Preload all frames
  useEffect(() => {
    let loaded = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i).padStart(3, "0");
      img.src = `/coffee-frames/ezgif-frame-${num}.jpg`;
      img.onload = () => {
        loaded++;
        if (loaded === TOTAL_FRAMES) {
          imagesRef.current = images;
          setImagesLoaded(true);
          // Draw first frame
          drawFrame(0);
        }
      };
      img.onerror = () => {
        loaded++;
        if (loaded === TOTAL_FRAMES) {
          imagesRef.current = images;
          setImagesLoaded(true);
        }
      };
      images.push(img);
    }
  }, []);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    canvas.width = canvas.offsetWidth * (window.devicePixelRatio > 1 ? 2 : 1);
    canvas.height = canvas.offsetHeight * (window.devicePixelRatio > 1 ? 2 : 1);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Cover fit
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = canvas.width / canvas.height;
    let drawW: number, drawH: number, drawX: number, drawY: number;

    if (imgRatio > canvasRatio) {
      drawH = canvas.height;
      drawW = drawH * imgRatio;
      drawX = (canvas.width - drawW) / 2;
      drawY = 0;
    } else {
      drawW = canvas.width;
      drawH = drawW / imgRatio;
      drawX = 0;
      drawY = (canvas.height - drawH) / 2;
    }

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  // Scroll-driven frame animation
  useEffect(() => {
    if (!imagesLoaded) return;

    const handleScroll = () => {
      if (rafRef.current) return;

      rafRef.current = requestAnimationFrame(() => {
        const container = containerRef.current;
        if (!container) { rafRef.current = null; return; }

        const rect = container.getBoundingClientRect();
        const scrollHeight = container.scrollHeight - window.innerHeight;
        const scrollProgress = Math.max(0, Math.min(1, -rect.top / scrollHeight));

        const frameIndex = Math.min(
          TOTAL_FRAMES - 1,
          Math.floor(scrollProgress * TOTAL_FRAMES)
        );

        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          drawFrame(frameIndex);

          if (frameIndex < 60) {
            setHeroText({
              title1: "COFFEE,",
              title2: "REIMAGINED.",
              subtitle: "Crafted for the moments that matter. Elevate your daily ritual with our cinematic dark roast collection."
            });
          } else if (frameIndex < 120) {
            setHeroText({
              title1: "PURE",
              title2: "INTENSITY.",
              subtitle: "A symphony of flavor in every drop. Experience the raw power of our dark roast."
            });
          } else if (frameIndex < 180) {
            setHeroText({
              title1: "EXPERTLY",
              title2: "CRAFTED.",
              subtitle: "Roasted to perfection. Every bean is a testament to our dedication to the craft."
            });
          } else {
            setHeroText({
              title1: "YOUR DAILY",
              title2: "RITUAL.",
              subtitle: "The perfect calm before the storm. Start your day with moments that truly matter."
            });
          }
        }

        rafRef.current = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [imagesLoaded, drawFrame]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" ref={containerRef} className="relative h-[500vh]">
      {/* Sticky frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-noir-950 flex flex-col-reverse md:flex-row items-center justify-center">
        
        {/* Left: Hero content */}
        <div className="relative z-20 w-full md:w-1/2 flex flex-col justify-center px-8 md:px-12 lg:px-24 h-[60%] md:h-full bg-noir-950 pointer-events-auto shrink-0 shadow-[20px_0_50px_rgba(0,0,0,0.5)]">
          <motion.div className="max-w-2xl pt-20 md:pt-0">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={imagesLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 2 }}
              className="text-[10px] md:text-xs tracking-[0.5em] text-amber-gold/90 uppercase mb-4 md:mb-6 font-medium"
            >
              Premium Specialty Coffee
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={imagesLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 2.2 }}
              className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1] mb-6 md:mb-8"
            >
              <motion.span 
                key={heroText.title1}
                initial={{ opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.5 }}
                className="block"
              >
                {heroText.title1}
              </motion.span>
              <motion.span 
                key={heroText.title2}
                initial={{ opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.5 }}
                className="block shimmer-text text-amber-gold"
              >
                {heroText.title2}
              </motion.span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={imagesLoaded ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 2.6 }}
              className="min-h-[80px] mb-8 md:mb-12"
            >
              <motion.p
                key={heroText.subtitle}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-sm md:text-lg text-white/70 tracking-wide max-w-md font-light leading-relaxed"
              >
                {heroText.subtitle}
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={imagesLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 2.9 }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <button
                onClick={() => scrollToSection("#shop")}
                className="btn-magnetic px-8 py-4 bg-white text-noir-950 text-xs tracking-[0.2em] uppercase font-semibold rounded-full hover:scale-105 transition-transform"
              >
                Explore Coffee
              </button>
              <button
                onClick={() => scrollToSection("#story")}
                className="btn-magnetic px-8 py-4 border border-white/20 text-white text-xs tracking-[0.2em] uppercase font-semibold rounded-full hover:border-amber-gold/50 hover:text-amber-gold transition-all"
              >
                Our Story
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Canvas for scroll-driven video frames */}
        <div className="relative w-full h-[40%] md:h-full md:w-1/2 flex items-center justify-center bg-noir-950 overflow-hidden">
          {/* Seam blending gradient to hide any color mismatch */}
          <div className="absolute inset-y-0 left-0 w-32 md:w-48 bg-gradient-to-r from-noir-950 via-noir-950/80 to-transparent z-10 hidden md:block" />
          <div className="absolute inset-x-0 top-0 h-32 md:h-48 bg-gradient-to-b from-noir-950 via-noir-950/80 to-transparent z-10 block md:hidden" />
          
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-cover hero-canvas md:scale-105"
            aria-hidden="true"
          />
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={imagesLoaded ? { opacity: 1 } : {}}
          transition={{ delay: 3.5 }}
          className="absolute bottom-8 left-8 md:left-12 lg:left-24 flex flex-row items-center gap-4 z-20 hidden md:flex"
        >
          <span className="text-[9px] tracking-[0.3em] text-white/30 uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-12 h-[1px] bg-gradient-to-r from-white/30 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
