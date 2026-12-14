import React, { useState, useCallback, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Preloader from "../components/Preloader";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import PhoneShowcase from "../components/PhoneShowcase";
import Features from "../components/Features";
import Products from "../components/Products";
import ProductModal from "../components/ProductModal";
import Footer from "../components/Footer";
import {
  scrollToSection,
  scrollToProductIndex,
  scrollToProductByName,
} from "../utils/scrollToSection";

const hasShownPreloader = { current: false };

export default function Home() {
  const [loaded, setLoaded] = useState(hasShownPreloader.current);
  const [activeProduct, setActiveProduct] = useState(null);
  const handleDone = useCallback(() => {
    hasShownPreloader.current = true;
    setLoaded(true);
  }, []);
  const location = useLocation();
  const skipPreloader = useRef(hasShownPreloader.current);

  useEffect(() => {
    const target = location.state?.scrollTo;
    const product = location.state?.product;
    if ((!target && !product) || !loaded) return;

    const timer = setTimeout(() => {
      if (product) scrollToProductByName(product);
      else if (target === "Products") scrollToProductIndex(0);
      else scrollToSection(target);
    }, 80);

    return () => clearTimeout(timer);
  }, [location.state, loaded]);

  return (
    <>
      {!skipPreloader.current && <Preloader onDone={handleDone} />}

      <div
        className="app"
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.6s ease",
          pointerEvents: loaded ? "auto" : "none",
        }}
      >
        <Navbar />
        <Hero />
        <PhoneShowcase />
        <Features />
        <Products onExplore={setActiveProduct} enabled={loaded} />
        <Footer />
      </div>

      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </>
  );
}
