import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-[var(--color-brand-dark)] border-t border-[var(--color-brand-gold)]/10 pt-16 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-green)]/10 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-heading text-2xl font-bold tracking-wider text-[var(--color-brand-gold)] mb-4 text-glow">
              REGAL FARMS
            </h3>
            <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
              Experience ultra-premium farmland living. A futuristic, ecosystem-driven estate blending natural beauty with modern luxury.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {['Estate Map', 'Project Highlights', 'Gallery', 'Investment'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-[var(--color-brand-gold)] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li>+1 (555) REGAL-4U</li>
              <li>invest@regalfarms.land</li>
              <li>100 Valley Road, Serenity Estate</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-[var(--color-brand-gold)]/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Regal Farms Land Project. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-[var(--color-brand-gold)] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[var(--color-brand-gold)] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
