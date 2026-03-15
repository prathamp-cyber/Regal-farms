'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const images = [
  { id: 1, title: 'Lush Green Pastures', src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop' },
  { id: 2, title: 'Modern Farmhouses', src: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1000&auto=format&fit=crop' },
  { id: 3, title: 'Orchards & Trails', src: 'https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?q=80&w=1000&auto=format&fit=crop' },
  { id: 4, title: 'Serene Lakes', src: 'https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?q=80&w=1000&auto=format&fit=crop' },
];

export default function Gallery() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ['1%', '-75%']);

  return (
    <section id="gallery" ref={targetRef} className="relative h-[300vh] bg-[var(--color-brand-dark)]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-20">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold text-white text-glow"
          >
            The <span className="text-[var(--color-brand-gold)]">Regal</span> Lifestyle
          </motion.h2>
          <p className="text-gray-400 mt-4 text-lg">Scroll to explore the beauty of our estates.</p>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-4 sm:px-8 w-[400vw] h-[60vh] items-center">
          {images.map((img) => (
            <div 
              key={img.id}
              className="relative w-screen max-w-4xl h-[50vh] md:h-[60vh] shrink-0 rounded-3xl overflow-hidden glass-card group"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url(${img.src})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-dark)]/90 via-[var(--color-brand-dark)]/20 to-transparent" />
              
              <div className="absolute bottom-10 left-10 right-10 flex items-end justify-between">
                <h3 className="text-3xl font-heading font-bold text-white">{img.title}</h3>
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center border-[var(--color-brand-gold)]/50 text-[var(--color-brand-gold)]">
                  →
                </div>
              </div>
            </div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
