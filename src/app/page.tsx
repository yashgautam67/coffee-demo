"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import CoffeeStory from "@/components/CoffeeStory";
import BeanSection from "@/components/BeanSection";
import CraftSection from "@/components/CraftSection";
import SignatureProduct from "@/components/SignatureProduct";
import CoffeeCustomizer from "@/components/CoffeeCustomizer";
import BrandStory from "@/components/BrandStory";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import CinematicHero from "@/components/CinematicHero";

const LoadingScreen = dynamic(() => import("@/components/LoadingScreen"), {
  ssr: false,
});
const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: false });
const CartDrawer = dynamic(() => import("@/components/CartDrawer"), {
  ssr: false,
});
const CursorGlow = dynamic(() => import("@/components/CursorGlow"), {
  ssr: false,
});

export default function Home() {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isScreenComplete, setIsScreenComplete] = useState(false);

  const handleReady = useCallback(() => {
    setIsReady(true);
    // Add a small delay before actually unmounting the loading screen for smoothness
    setTimeout(() => {
      setIsScreenComplete(true);
    }, 800);
  }, []);

  return (
    <div className="bg-[#050505] min-h-screen">
      {!isScreenComplete && (
        <LoadingScreen 
          progress={loadingProgress} 
          isComplete={isReady} 
        />
      )}

      <CursorGlow />
      <Navbar />
      <CartDrawer />

      <main>
        <CinematicHero 
          onLoadProgress={setLoadingProgress} 
          onReady={handleReady} 
        />
        
        {/* The rest of the page flows naturally after the cinematic sequence */}
        <div className="relative z-10 bg-[#050505]">
          <CoffeeStory />
          <BeanSection />
          <CraftSection />
          <SignatureProduct />
          <CoffeeCustomizer />
          <BrandStory />
          <FinalCTA />
        </div>
      </main>

      <Footer />
    </div>
  );
}
