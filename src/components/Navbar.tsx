import { useEffect, useState } from 'react';
import { Menu, X, Anchor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'Destinations',
    href: '#destinations'
  },
  {
    name: 'Experiences',
    href: '#experiences'
  },
  {
    name: 'Gallery',
    href: '#gallery'
  },
  {
    name: 'About',
    href: '#about'
  }];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-seafoam-200 py-4' : 'bg-transparent py-6'}`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#" className="flex items-center gap-2">
            <Anchor
              className={`h-5 w-5 ${isScrolled ? 'text-ocean-600' : 'text-white'} transition-colors`} />

            <span
              className={`text-xl font-serif tracking-widest ${isScrolled ? 'text-navy-900' : 'text-white'} transition-colors`}>

              SRI LANKA
            </span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-light tracking-widest uppercase hover:text-ocean-500 transition-colors ${isScrolled ? 'text-navy-900/70' : 'text-white/80'}`}>

                {link.name}
              </a>
            )}
            <a href="#cta" className="border border-ocean-600 text-white hover:bg-ocean-600 hover:text-white px-6 py-2 text-sm font-light tracking-widest uppercase transition-all duration-300">
              Plan Your Trip
            </a>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>

            {isMobileMenuOpen ?
            <X
              className={`h-6 w-6 ${isScrolled ? 'text-navy-900' : 'text-white'}`} /> :


            <Menu
              className={`h-6 w-6 ${isScrolled ? 'text-navy-900' : 'text-white'}`} />

            }
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-white border-t border-seafoam-200 overflow-hidden">

            <div className="px-6 py-8 space-y-6 flex flex-col">
              {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-light tracking-widest uppercase text-navy-900/70 hover:text-ocean-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}>

                  {link.name}
                </a>
            )}
              <button className="border border-ocean-600 text-ocean-600 px-6 py-3 text-sm font-light tracking-widest uppercase w-full mt-2">
                Plan Your Trip
              </button>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </nav>);

}