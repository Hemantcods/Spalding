import { motion } from 'motion/react';

export function ProductDetails() {
  return (
    <section className="bg-transparent text-white py-32 px-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="font-display text-[10vw] lg:text-[8vw] leading-[0.85] uppercase tracking-tighter mb-12">
            The <span className="text-[#FF4500]">Standard</span> of Excellence
          </h2>
          <div className="space-y-8">
            <div className="border-l-2 border-[#FF4500] pl-6">
              <h4 className="text-xs uppercase tracking-widest text-white/40 mb-2">Material</h4>
              <p className="text-xl font-display uppercase">Premium Composite Leather</p>
            </div>
            <div className="border-l-2 border-[#FF4500] pl-6">
              <h4 className="text-xs uppercase tracking-widest text-white/40 mb-2">Size</h4>
              <p className="text-xl font-display uppercase">Official Size 7 (29.5")</p>
            </div>
            <div className="border-l-2 border-[#FF4500] pl-6">
              <h4 className="text-xs uppercase tracking-widest text-white/40 mb-2">Usage</h4>
              <p className="text-xl font-display uppercase">Indoor Professional Play</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative aspect-square flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,69,0,0.1)_0%,_transparent_70%)]" />
          <img 
            src="https://picsum.photos/seed/basketball-detail/800/800" 
            alt="Basketball Detail" 
            className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-8 -right-8 bg-[#FF4500] p-8 rounded-full neon-glow hidden md:block">
            <div className="text-black font-display text-4xl leading-none">NBA<br/>OFFICIAL</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
