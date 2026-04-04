/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { ProductDetails } from './components/ProductDetails';
import { Footer } from './components/Footer';
import { Scene3D } from './components/Scene3D';
import Cursor from './components/Cursor';
import Loading from './components/Loading';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading,setLoading]=useState(true)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Disable scroll when loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [loading]);

  // simulate loading (replace with real 3D load later)
  useEffect(() => {
    setTimeout(() => setLoading(false), 5000);
  }, []);

  return (
    <main ref={containerRef} className="relative bg-black">

      {loading && <Loading />}
      <Cursor/>
      {/* Fixed 3D Scene */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        <Scene3D scrollYProgress={scrollYProgress} />
      </div>

      {/* Content Sections */}
      <div className="relative">
        <Hero />
        <Features />
        <ProductDetails />
        <Footer />
      </div>
    </main>
  );
}
