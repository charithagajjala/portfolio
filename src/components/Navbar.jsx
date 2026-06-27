import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Experience', to: 'experience' },
    { name: 'Projects', to: 'projects' },
    { name: 'Education', to: 'education' },
    { name: 'Certificates', to: 'certificates' },
    { name: 'Contact', to: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadResume = () => {
    // Provide path to your resume PDF in public folder
    window.open('/Resume_Charitha.pdf', '_blank');
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center max-w-7xl">
        <Link
          to="hero"
          smooth={true}
          duration={500}
          className="text-2xl cursor-pointer flex items-baseline gap-2"
        >
          <span className="font-bold tracking-tighter text-white">
            Charitha<span className="text-primary">.</span>
          </span>
          <span className="font-light tracking-[0.2em] text-text-muted text-xs uppercase hidden sm:block mt-1">
            Portfolio
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          <ul className="flex space-x-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.to}
                  smooth={true}
                  duration={500}
                  spy={true}
                  activeClass="text-primary font-medium"
                  className="text-sm text-text-muted hover:text-white transition-colors cursor-pointer"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <button
            onClick={handleDownloadResume}
            className="bg-primary hover:bg-indigo-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors border border-primary/50 hover:shadow-[0_0_15px_rgba(79,70,229,0.5)]"
          >
            Resume
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-text hover:text-white transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass shadow-xl border-t border-white/5 lg:hidden"
          >
            <ul className="flex flex-col py-4 px-6 space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    onClick={() => setIsOpen(false)}
                    className="block text-text-muted hover:text-white transition-colors cursor-pointer text-lg"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <button
                  onClick={() => {
                    handleDownloadResume();
                    setIsOpen(false);
                  }}
                  className="w-full bg-primary hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-medium transition-colors"
                >
                  Download Resume
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
