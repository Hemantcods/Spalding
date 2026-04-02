import { motion } from 'motion/react';

const features = [
  {
    id: '01',
    title: 'Advanced Grip',
    description: 'Micro-pebble surface technology for ultimate control and moisture management.',
  },
  {
    id: '02',
    title: 'True Flight',
    description: 'Precision-balanced core ensures consistent bounce and aerodynamic stability.',
  },
  {
    id: '03',
    title: 'Elite Durability',
    description: 'Composite leather construction designed for high-intensity indoor performance.',
  },
];

export function Features() {
  return (
    <section className="bg-transparent text-white py-32 px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {features.map((feature) => (
            <motion.div 
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group"
            >
              <div className="font-display text-6xl text-[#FF4500] mb-6 opacity-50 group-hover:opacity-100 transition-opacity">
                {feature.id}
              </div>
              <h3 className="font-display text-3xl uppercase tracking-tight mb-4">
                {feature.title}
              </h3>
              <p className="text-white/60 leading-relaxed font-sans">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
