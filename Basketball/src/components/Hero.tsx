import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";

export function Hero() {
  return (
    <div className="relative h-screen w-full bg-transparent flex flex-col items-center justify-center overflow-hidden">
      {/* Background Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(217,91,40,0.15)_0%,_transparent_70%)] pointer-events-none" />

      {/* Navigation Bar */}
      <nav className="absolute top-0 w-full p-8 flex justify-between items-center z-50">
        <div className="text-2xl font-display tracking-tighter">SPALDING</div>
        <div className="hidden md:flex space-x-12 text-sm uppercase tracking-widest font-medium text-white/60">
          <a href="#" className="hover:text-white transition-colors cursor-pointer">
            Products
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Customize
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Contacts
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer">
            <ShoppingCart size={20} />
          </button>
        </div>
      </nav>

      {/* Brutalist Typography Layer */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0 ">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="font-display text-[25vw] leading-none text-[#d0c9c9] tracking-tighter uppercase flex-col px-40"
          style={{ zIndex: 1 }}
        >
          SPAL
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="font-display text-[25vw] leading-none text-[#d0c9c9] tracking-tighter uppercase flex-col px-40"
          style={{ zIndex: 1 }}
        >
          DING
        </motion.h1>
      </div>

      {/* UI Elements */}

      {/* Bottom Left Price Tag */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="absolute bottom-12 left-12 z-20"
      >
        <div className="text-xs uppercase tracking-widest text-white/40 mb-1">
          Official Game Ball
        </div>
        <div className="text-4xl font-display text-[#FF4500] text-shadow-neon">
          $159.00
        </div>
      </motion.div>

      {/* Bottom Center Add to Cart Button */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
      >
        <button className="bg-[#FF4500] text-black font-display text-xl px-12 py-4 rounded-full neon-glow hover:scale-105 active:scale-95 transition-all uppercase tracking-tight pointer-events-auto">
          Add to Cart
        </button>
      </motion.div>

      {/* Bottom Right Details */}
      <div className="absolute bottom-12 right-12 z-20 text-right hidden md:block">
        <div className="text-xs uppercase tracking-widest text-white/40 mb-1">
          Series
        </div>
        <div className="text-xl font-display uppercase">Precision Pro</div>
      </div>
    </div>
  );
}
