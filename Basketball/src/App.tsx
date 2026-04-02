/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { ProductDetails } from './components/ProductDetails';
import { Footer } from './components/Footer';
import { Scene3D } from './components/Scene3D';
import Cursor from './components/Cursor';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main ref={containerRef} className="relative bg-black">


      {/* here the cursor animation */}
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
