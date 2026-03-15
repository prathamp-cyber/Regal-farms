'use client';

import { motion } from 'framer-motion';

const stories = [
  {
    title: 'Organic Farming',
    desc: 'Grow your own zero-pesticide produce guided by expert horticulturists.',
    img: 'https://images.unsplash.com/photo-1595841696650-84bf05942be6?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Weekend Retreat',
    desc: 'Escape the city to your custom-built sustainable farmhouse oasis.',
    img: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Community & Nature',
    desc: 'Join a like-minded community passionate about ecology and wellness.',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop'
  }
];

export default function Lifestyle() {
  return (
    <section className="py-24 bg-[var(--color-brand-dark)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-white"
          >
            A Better Way to <span className="text-[var(--color-brand-gold)]">Live</span>
          </motion.h2>
        </div>

        <div className="space-y-32">
          {stories.map((story, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}>
              
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 1 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2"
              >
                <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden group">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={story.img} 
                    alt={story.title} 
                    className="object-cover w-full h-full scale-105 group-hover:scale-100 transition-transform duration-1000"
                  />
                  {/* Decorative corner borders */}
                  <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-[var(--color-brand-gold)] z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
                  <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-[var(--color-brand-gold)] z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="w-full md:w-1/2 px-4 md:px-12"
              >
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                  {story.title}
                </h3>
                <p className="text-xl text-gray-400 leading-relaxed max-w-lg shadow-[var(--color-brand-gold)]">
                  {story.desc}
                </p>
                <button className="mt-8 text-[var(--color-brand-gold)] font-medium text-lg uppercase tracking-wider flex items-center gap-2 hover:gap-4 transition-all">
                  Discover More <span>→</span>
                </button>
              </motion.div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
