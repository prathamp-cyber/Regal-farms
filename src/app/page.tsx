'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Highlights from '@/components/sections/Highlights';
import Lifestyle from '@/components/sections/Lifestyle';
import Gallery from '@/components/sections/Gallery';
import Investment from '@/components/sections/Investment';
import Contact from '@/components/sections/Contact';

const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), { ssr: false });
const MapScene = dynamic(() => import('@/components/3d/MapScene'), { ssr: false });

export default function Home() {
  return (
    <main className="min-h-screen relative bg-[var(--color-brand-dark)] font-sans antialiased text-white selection:bg-[var(--color-brand-gold)] selection:text-[var(--color-brand-dark)]">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <HeroScene />
          {/* Overlay gradient so text remains readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-brand-dark)]/40 via-transparent to-[var(--color-brand-dark)] pointer-events-none" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20 pointer-events-none">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6 tracking-tight drop-shadow-xl pointer-events-auto">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-gold)] to-[var(--color-brand-gold-muted)]">Premium</span> Farmland Estate
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto font-light leading-relaxed pointer-events-auto">
            Experience the future of natural living. Secure your legacy in our exclusive 3D-mapped agricultural community.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pointer-events-auto">
            <button className="px-8 py-4 rounded-full bg-[var(--color-brand-gold)] text-[var(--color-brand-dark)] font-semibold text-lg hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              Explore Regal Farms
            </button>
            <button className="px-8 py-4 rounded-full border border-[var(--color-brand-gold)]/50 glass text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300">
              View Investment Plan
            </button>
          </div>
        </div>
      </section>

      <Highlights />
      
      <section id="map" className="min-h-screen py-24 flex items-center justify-center relative">
        <div className="text-center z-10 w-full px-4 h-full flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-brand-gold)] mb-4 text-glow">Interactive Plot Map</h2>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto">Hover over the plots to view availability, pricing and sizes. Zoom and rotate the 3D map to explore the estate.</p>
          
          <div className="glass-card w-full max-w-6xl mx-auto h-[600px] rounded-3xl flex items-center justify-center border border-[var(--color-brand-gold)]/20 relative overflow-hidden shadow-2xl">
            <MapScene />
            
            {/* Map UI Overlays */}
            <div className="absolute bottom-6 right-6 glass px-4 py-2 rounded-lg text-sm flex gap-4">
               <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#166534]"></div>Available</div>
               <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#374151]"></div>Reserved</div>
            </div>
          </div>
        </div>
      </section>

      <Lifestyle />
      <Gallery />
      <Investment />
      <Contact />

      <Footer />
    </main>
  );
}
