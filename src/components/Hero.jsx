import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Animated Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-indigo-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-7xl">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl md:text-2xl font-medium text-text-muted mb-4">
              Hello, I'm
            </h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6">
              GAJJALA <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">CHARITHA</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-4xl font-semibold text-text mb-8 h-12"
          >
            <TypeAnimation
              sequence={[
                'Computer Science Engineering Student',
                1000,
                'Java Developer',
                1000,
                'Full Stack Learner',
                1000,
                'AI Enthusiast',
                1000,
                'Problem Solver',
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            "I enjoy building intelligent software, web applications, and AI-powered solutions that solve real-world problems."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <button
              onClick={() => window.open('/Resume_Charitha.pdf', '_blank')}
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-primary hover:bg-indigo-700 text-white font-medium flex items-center justify-center gap-2 transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]"
            >
              <Download size={20} />
              Download Resume
            </button>
            <Link
              to="projects"
              smooth={true}
              duration={500}
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-card hover:bg-slate-700 text-white font-medium border border-white/10 flex items-center justify-center gap-2 transition-all cursor-pointer hover:scale-105"
            >
              View Projects
              <ArrowRight size={20} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex items-center justify-center gap-6"
          >
            <SocialIcon href="https://github.com/charithagajjala" icon={<FaGithub size={24} />} />
            <SocialIcon href="https://www.linkedin.com/in/charithagajjala123/" icon={<FaLinkedin size={24} />} />
            <SocialIcon href="mailto:charithagajjala1@gmail.com" icon={<Mail size={24} />} />
          </motion.div>
        </div>
      </div>
      

    </section>
  );
};

const SocialIcon = ({ href, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-12 h-12 flex items-center justify-center rounded-full bg-card hover:bg-primary/20 border border-white/5 hover:border-primary/50 text-text-muted hover:text-white transition-all hover:scale-110 hover:shadow-[0_0_15px_rgba(79,70,229,0.3)]"
  >
    {icon}
  </a>
);

export default Hero;
