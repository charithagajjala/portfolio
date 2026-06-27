import React from 'react';
import { Link } from 'react-scroll';
import { Mail, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-white/5 py-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold tracking-tighter text-white mb-2">
              Charitha<span className="text-primary">.</span>
            </h3>
            <p className="text-text-muted text-sm flex items-center justify-center md:justify-start gap-1">
              &copy; {new Date().getFullYear()} Charitha Gajjala. All Rights Reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com/charithagajjala" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white hover:scale-110 transition-all">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/charithagajjala123/" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white hover:scale-110 transition-all">
              <FaLinkedin size={20} />
            </a>
            <a href="mailto:charithagajjala1@gmail.com" className="text-text-muted hover:text-white hover:scale-110 transition-all">
              <Mail size={20} />
            </a>
          </div>

          <Link
            to="hero"
            smooth={true}
            duration={500}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary/20 flex items-center justify-center text-text-muted hover:text-primary transition-colors cursor-pointer border border-white/10"
          >
            <ArrowUp size={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
