'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative bg-[var(--color-brand-green)] overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--color-brand-gold)]/30 to-transparent" />
      <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] rounded-full bg-[var(--color-brand-gold)]/5 blur-[120px]" />
      <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] rounded-full bg-[#163022] blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
              Invest in your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-gold)] to-[var(--color-brand-gold-muted)]">Legacy Today.</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-md">
              Schedule a private site visit or speak with our investment advisors to secure your premium farmland plot before prices rise.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass border border-[var(--color-brand-gold)]/30 flex items-center justify-center text-[var(--color-brand-gold)]">
                  📞
                </div>
                <div>
                  <p className="text-sm text-gray-400">Call Us 24/7</p>
                  <p className="text-white font-medium">+1 (555) REGAL-4U</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass border border-[var(--color-brand-gold)]/30 flex items-center justify-center text-[var(--color-brand-gold)]">
                  📍
                </div>
                <div>
                  <p className="text-sm text-gray-400">Estate Location</p>
                  <p className="text-white font-medium">100 Valley Road, Serenity Estate</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 md:p-10 rounded-3xl border border-[var(--color-brand-gold)]/20 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Request Callback</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wider">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wider">Phone</label>
                  <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs text-gray-400 uppercase tracking-wider">Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors" placeholder="john@example.com" />
              </div>

              <div className="space-y-2">
                <label className="text-xs text-gray-400 uppercase tracking-wider">Interested Plot Size</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors appearance-none">
                  <option className="bg-[var(--color-brand-dark)]">1 Acre</option>
                  <option className="bg-[var(--color-brand-dark)]">1.5 Acres</option>
                  <option className="bg-[var(--color-brand-dark)]">2 Acres</option>
                  <option className="bg-[var(--color-brand-dark)]">Custom Size</option>
                </select>
              </div>

              <button className="w-full py-4 rounded-xl bg-[var(--color-brand-gold)] text-[var(--color-brand-dark)] font-bold text-lg hover:bg-white hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300 mt-4">
                Submit Request
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
