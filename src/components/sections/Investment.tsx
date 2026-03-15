'use client';

import { motion } from 'framer-motion';
import { Target, Leaf, Banknote, MapPin } from 'lucide-react';

const stats = [
  { value: '15%', label: 'Projected Annual ROI', icon: Banknote },
  { value: '45+', label: 'Acres of Greenery', icon: Leaf },
  { value: '100%', label: 'Clear Land Titles', icon: ShieldCheckIcon }, // Note: ShieldCheckIcon will be mapped to a different import
  { value: '1hr', label: 'From Metropolis', icon: MapPin },
];

function ShieldCheckIcon(props: any) {
  return (
    <Target {...props} /> // Fallback icon
  );
}

export default function Investment() {
  return (
    <section id="investment" className="py-24 bg-[var(--color-brand-dark)] border-t border-[var(--color-brand-gold)]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
          >
            A Grounded <span className="text-[var(--color-brand-gold)]">Investment</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Unlike volatile markets, premium agricultural land offers stable, tangible asset appreciation alongside lifestyle benefits.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, type: 'spring' }}
              className="glass p-6 md:p-8 rounded-3xl text-center border-t border-[var(--color-brand-gold)]/20 hover:bg-white/5 transition-colors"
            >
              <stat.icon className="mx-auto text-[var(--color-brand-gold)] mb-4" size={32} />
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm md:text-base text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Infographic block */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-12 rounded-[2rem] relative overflow-hidden flex flex-col md:flex-row items-center gap-12"
        >
          {/* Chart decoration */}
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--color-brand-gold)_0%,_transparent_40%)] opacity-5" />
          
          <div className="w-full md:w-1/2 relative z-10">
            <h3 className="text-3xl font-heading font-bold text-white mb-6">Why Farmland?</h3>
            <ul className="space-y-6">
              {[
                'Tax-free agricultural income benefits',
                'Hedge against inflation with a scarce asset',
                'Earn passive income through organic produce sharing',
                'Build a multi-generational legacy'
              ].map((text, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-[var(--color-brand-gold)]/20 text-[var(--color-brand-gold)] flex items-center justify-center shrink-0 mt-1">
                    ✓
                  </div>
                  <span className="text-gray-300 text-lg leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="w-full md:w-1/2 flex justify-center relative z-10">
            <div className="w-full aspect-square max-w-[400px] rounded-full border-2 border-dashed border-[var(--color-brand-gold)]/30 flex items-center justify-center relative animate-[spin_60s_linear_infinite]">
              <div className="absolute inset-8 rounded-full border border-[var(--color-brand-gold)]/20 flex items-center justify-center space-x-2">
                <div className="w-3 h-3 bg-[var(--color-brand-green-light)] rounded-full animate-pulse" />
                <div className="w-4 h-4 bg-[var(--color-brand-gold)] rounded-full shadow-[0_0_20px_var(--color-brand-gold)]" />
                <div className="w-3 h-3 bg-[var(--color-brand-green-light)] rounded-full animate-pulse" />
              </div>
            </div>
            {/* Overlay non-spinning text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-4xl font-heading font-bold text-[var(--color-brand-gold)]">300%</span>
              <span className="text-sm text-gray-400 mt-2 uppercase tracking-widest text-center">Average 10-Yr<br/>Growth</span>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
