"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

interface ScrollVideoProps {
  onLoadProgress: (progress: number) => void;
  onReady: () => void;
  children?: React.ReactNode;
}

export default function ScrollVideo({ onLoadProgress, onReady, children }: ScrollVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [frames, setFrames] = useState<string[]>([]);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const animationRef = useRef<number | null>(null);
  
  // Fetch frame list
  useEffect(() => {
    const fetchFrames = async () => {
      try {
        const response = await fetch('/api/frames');
        const data = await response.json();
        
        if (data.frames && data.frames.length > 0) {
          setFrames(data.frames);
          imagesRef.current = new Array(data.frames.length).fill(null);
        }
      } catch (error) {
        console.error("Failed to fetch frames:", error);
      }
    };
    
    fetchFrames();
  }, []);

  // Preload and progressive rendering
  useEffect(() => {
    if (frames.length === 0) return;

    let loadedCount = 0;
    const totalFrames = frames.length;
    
    // We consider the video "ready" when the first 10 frames are loaded
    const READY_THRESHOLD = Math.min(10, totalFrames);
    let hasSignaledReady = false;

    const loadImage = (index: number) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.src = frames[index];
        
        img.onload = () => {
          imagesRef.current[index] = img;
          loadedCount++;
          
          const progress = Math.round((loadedCount / totalFrames) * 100);
          onLoadProgress(progress);
          
          if (loadedCount >= READY_THRESHOLD && !hasSignaledReady) {
            hasSignaledReady = true;
            onReady();
            
            // Draw the first frame immediately once ready
            if (index === 0 || !currentFrameRef.current) {
              drawFrame(0);
            }
          }
          resolve();
        };
        
        img.onerror = () => {
          console.error(`Failed to load frame ${index}`);
          loadedCount++; // Increment anyway to prevent hanging
          resolve();
        };
      });
    };

    // Load progressively to not freeze the browser
    const preloadFrames = async () => {
      // Load first frame immediately
      await loadImage(0);
      
      // Load the rest in chunks
      const CHUNK_SIZE = 5;
      for (let i = 1; i < totalFrames; i += CHUNK_SIZE) {
        const chunk = [];
        for (let j = 0; j < CHUNK_SIZE && i + j < totalFrames; j++) {
          chunk.push(loadImage(i + j));
        }
        await Promise.all(chunk);
      }
    };

    preloadFrames();
  }, [frames, onLoadProgress, onReady]);

  // Canvas drawing logic (object-fit: cover equivalent)
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[index];

    if (!canvas || !ctx || !img) return;

    // Handle high DPI displays
    // Maximize at 2 to prevent extreme performance drops on 3x/4x screens
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    
    const targetWidth = Math.round(rect.width * dpr);
    const targetHeight = Math.round(rect.height * dpr);

    // Only resize canvas if dimensions changed
    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      ctx.scale(dpr, dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
    }

    const canvasRatio = rect.width / rect.height;
    const imgRatio = img.width / img.height;

    let drawWidth = rect.width;
    let drawHeight = rect.height;
    let offsetX = 0;
    let offsetY = 0;

    // Cover logic
    if (canvasRatio > imgRatio) {
      // Canvas is wider than image (relative)
      drawHeight = rect.width / imgRatio;
      offsetY = (rect.height - drawHeight) / 2;
    } else {
      // Canvas is taller than image (relative)
      drawWidth = rect.height * imgRatio;
      offsetX = (rect.width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, rect.width, rect.height);
    
    // Ensure smoothing is always on
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      drawFrame(Math.round(currentFrameRef.current));
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  // Scroll mapping & Animation loop
  useEffect(() => {
    if (frames.length === 0) return;

    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const scrollPosition = -rect.top;
      const totalScrollableHeight = rect.height - window.innerHeight;
      
      // Clamp between 0 and 1
      const progress = Math.max(0, Math.min(1, scrollPosition / totalScrollableHeight));
      
      targetFrameRef.current = progress * (frames.length - 1);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Initial check
    handleScroll();

    // Smooth interpolation loop
    const renderLoop = () => {
      // LERP (Linear Interpolation)
      currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * 0.1;
      
      // Draw if there's a significant change
      if (Math.abs(targetFrameRef.current - currentFrameRef.current) > 0.01) {
        const frameIndex = Math.round(currentFrameRef.current);
        if (frameIndex >= 0 && frameIndex < frames.length) {
          drawFrame(frameIndex);
        }
      }
      
      animationRef.current = requestAnimationFrame(renderLoop);
    };

    animationRef.current = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [frames.length, drawFrame]);

  return (
    <div ref={containerRef} className="relative w-full h-[500vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        
        {/* Background Video Canvas */}
        <div className="absolute inset-0 w-full h-full z-0">
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            style={{ 
              width: "100%", 
              height: "100%",
            }}
          />
        </div>

        {/* Gradient Overlay for Text Legibility */}
        <div className="absolute inset-0 w-full lg:w-2/3 bg-gradient-to-r from-black via-black/70 to-transparent z-0 pointer-events-none" />

        {/* LHS Text Content */}
        <div className="relative z-10 w-full lg:w-1/2 h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 pointer-events-none lg:pointer-events-auto">
          {children}
        </div>
        
      </div>
    </div>
  );
}
