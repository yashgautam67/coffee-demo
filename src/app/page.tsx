"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import CoffeeStory from "@/components/CoffeeStory";
import BeanSection from "@/components/BeanSection";
import CraftSection from "@/components/CraftSection";
import SignatureProduct from "@/components/SignatureProduct";
import CoffeeCustomizer from "@/components/CoffeeCustomizer";
import BrandStory from "@/components/BrandStory";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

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
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      <CursorGlow />
      <Navbar />
      <CartDrawer />

      <main>
        <Hero />
        <CoffeeStory />
        <BeanSection />
        <CraftSection />
        <SignatureProduct />
        <CoffeeCustomizer />
        <BrandStory />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
