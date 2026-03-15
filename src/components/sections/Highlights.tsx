'use client';

import { motion, Variants } from 'framer-motion';
import { Leaf, Navigation, Droplets, TrendingUp, ShieldCheck } from 'lucide-react';

const highlights = [
  {
    title: 'Premium Farmland',
    description: 'Rich, fertile soil perfectly suited for organic agriculture and weekend farming.',
    icon: Leaf,
    className: 'md:col-span-2 md:row-span-2 bg-gradient-to-br from-[var(--color-brand-green)] to-[var(--color-brand-green-light)]',
  },
  {
    title: 'Excellent Connectivity',
    description: 'Just 45 minutes from the city center via the new express highway.',
    icon: Navigation,
    className: 'md:col-span-1 md:row-span-1 glass',
  },
  {
    title: 'Utilities Ready',
    description: '24/7 sustainable water supply and underground electricity network.',
    icon: Droplets,
    className: 'md:col-span-1 md:row-span-1 glass',
  },
  {
    title: 'High ROI Investment',
    description: 'Land values in this ecological corridor are projecting 15% YOY growth.',
    icon: TrendingUp,
    className: 'md:col-span-1 md:row-span-1 glass border-[var(--color-brand-gold)]/30',
  },
  {
    title: 'Secure & Maintained',
    description: 'Gated community with 24/7 security and dedicated farm management services.',
    icon: ShieldCheck,
    className: 'md:col-span-1 md:row-span-1 glass',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};

export default function Highlights() {
  return (
    <section id="highlights" className="py-32 relative bg-[var(--color-brand-dark)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
          >
            Why Choose <span className="text-[var(--color-brand-gold)]">Regal Farms</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl text-lg leading-relaxed"
          >
            We combine the serenity of nature with the sophistication of modern infrastructure, creating a secure, thriving environment for your wealth and wellbeing.
          </motion.p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`rounded-3xl p-8 border border-white/5 flex flex-col justify-between group overflow-hidden relative shadow-lg hover:shadow-2xl transition-all duration-500 ${item.className}`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-gold)]/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-700" />
              
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 mb-6 group-hover:border-[var(--color-brand-gold)]/50 transition-colors duration-300">
                <item.icon className="text-[var(--color-brand-gold)]" size={28} />
              </div>
              
              <div className="z-10">
                <h3 className="text-2xl font-bold font-heading text-white mb-3 tracking-wide">{item.title}</h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
