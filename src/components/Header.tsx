import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Serviços', to: '/servicos' },
    { label: 'Sobre', to: '/sobre' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="relative w-full">
        {/* Logo - Left */}
        <NavLink 
          to="/" 
          className="absolute z-10"
          style={{
            left: '1.5rem',
            top: '50%',
            marginTop: '-1.75rem'
          }}
        >
          <div className="flex items-center">
            <img 
              src="/logo1.png" 
              alt="Stratégia" 
              className="h-14 w-auto"
            />
          </div>
        </NavLink>

        {/* Desktop Navigation - Centered */}
        <div 
          className="hidden md:flex items-center justify-center gap-8 absolute z-20"
          style={{
            left: '0',
            right: '0',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '100%',
            pointerEvents: 'none'
          }}
        >
          <div style={{ pointerEvents: 'auto', display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `text-base text-white/70 hover:text-white transition-colors duration-200 tracking-wide${isActive ? ' text-white active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Login & Mobile Menu Button - Right */}
        <div 
          className="flex items-center gap-4 z-30 absolute"
          style={{
            right: '1.5rem',
            top: '50%',
            marginTop: '-0.625rem'
          }}
        >
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `hidden md:flex text-base text-white/70 hover:text-white transition-colors duration-200 tracking-wide items-center${isActive ? ' text-white active' : ''}`
            }
          >
            Login
          </NavLink>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white/90 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center h-20 relative">
            {/* Spacer for mobile - Logo takes space on mobile */}
            <div className="md:hidden">
              <NavLink to="/" className="relative group z-10">
                <div className="flex items-center">
                  <img 
                    src="/logo1.png" 
                    alt="Stratégia" 
                    className="h-14 w-auto"
                  />
                </div>
              </NavLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0a0a0a] border-b border-white/5"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-sm text-white/70 hover:text-white transition-colors duration-200 tracking-wide${isActive ? ' text-white active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm text-white/70 hover:text-white transition-colors duration-200 tracking-wide pt-4 border-t border-white/10${isActive ? ' text-white active' : ''}`
                }
              >
                Login
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
