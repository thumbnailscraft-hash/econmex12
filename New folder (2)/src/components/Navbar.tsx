import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Magnetic } from './Magnetic';
import { cn } from '../lib/utils';
import { ChevronDown } from 'lucide-react';

const NAV_LINKS = [
  { name: 'HOME', path: '/' },
  { name: 'ABOUT', path: '/about' },
  { 
    name: 'SERVICES', 
    path: '/services', 
    dropdown: [
      'Ecommerce', 'Web Dev', 'Logo', 'Motion', 'App', 'SEO', 'Marketing', 'Copywriting'
    ] 
  },
  { 
    name: 'PACKAGES', 
    path: '/packages',
    dropdown: [
      'LOGO', 'WEB', 'ECOMMERCE', 'SEO', 'MARKETING'
    ]
  },
  { name: 'CONTACT', path: '/contact' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500",
      isScrolled ? "h-20 bg-void/80 backdrop-blur-xl border-b border-border py-4" : "h-24 bg-transparent py-8"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 border border-white flex items-center justify-center font-display font-bold text-xl group-hover:bg-white group-hover:text-black transition-colors duration-300">
            EX
          </div>
          <span className="font-display font-bold tracking-tighter text-2xl">ECOMNEX</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <div key={link.name} className="relative group/nav">
              <Link
                to={link.path}
                className={cn(
                  "font-mono text-xs tracking-[0.2em] transition-colors duration-300",
                  location.pathname === link.path ? "text-white" : "text-muted hover:text-white"
                )}
              >
                {link.name}
                {link.dropdown && <ChevronDown className="inline-block ml-1 w-3 h-3 opacity-50 group-hover/nav:rotate-180 transition-transform duration-300" />}
              </Link>
              
              {link.dropdown && (
                <div className="absolute top-full left-0 pt-4 opacity-0 pointer-events-none group-hover/nav:opacity-100 group-hover/nav:pointer-events-auto transition-all duration-300">
                  <div className="bg-surface-2 border border-white/10 p-4 min-w-[200px] flex flex-col gap-2">
                    {link.dropdown.map((item, idx) => (
                      <motion.div
                        key={item}
                        initial={{ x: -10, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <Link to={link.path} className="font-mono text-[10px] text-muted hover:text-white block">
                          {item.toUpperCase()}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <Magnetic>
            <Link
              to="/contact"
              className="px-6 py-2 border border-white/20 font-mono text-[10px] tracking-widest hover:bg-white hover:text-black transition-all duration-500"
            >
              GET A QUOTE
            </Link>
          </Magnetic>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden w-8 h-8 flex flex-col justify-center items-center gap-1.5"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          <motion.div animate={{ rotate: mobileMenu ? 45 : 0, y: mobileMenu ? 4 : 0 }} className="w-full h-0.5 bg-white" />
          <motion.div animate={{ opacity: mobileMenu ? 0 : 1 }} className="w-full h-0.5 bg-white" />
          <motion.div animate={{ rotate: mobileMenu ? -45 : 0, y: mobileMenu ? -4 : 0 }} className="w-full h-0.5 bg-white" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-void z-40 pt-32 px-10 flex flex-col gap-8 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenu(false)}
                className="font-display text-4xl font-bold tracking-tighter"
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
