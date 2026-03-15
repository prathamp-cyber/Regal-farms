'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Estate Map', href: '#map' },
  { name: 'Highlights', href: '#highlights' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Investment', href: '#investment' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-heading text-2xl font-bold tracking-wider text-[var(--color-brand-gold)] text-glow">
                REGAL FARMS
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-[var(--color-brand-gold)] transition-colors tracking-wide"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#contact"
              className="px-6 py-2.5 rounded-full bg-[var(--color-brand-green)] border border-[var(--color-brand-gold)]/30 text-[var(--color-brand-gold)] font-medium hover:bg-[var(--color-brand-gold)] hover:text-[var(--color-brand-dark)] transition-all duration-300 glow-gold"
            >
              Book Visit
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[var(--color-brand-gold)] hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 w-full p-4 border-t border-[var(--color-brand-gold)]/10 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-base font-medium p-2 hover:bg-[var(--color-brand-gold)]/10 rounded-md transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="w-full text-center px-6 py-3 mt-2 rounded-full border border-[var(--color-brand-gold)]/50 text-[var(--color-brand-gold)] font-medium hover:bg-[var(--color-brand-gold)] hover:text-[var(--color-brand-dark)] transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Book Visit
          </Link>
        </div>
      )}
    </nav>
  );
}
