import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Monitor } from 'lucide-react';

const Certificates = () => {
  const certificates = [
    {
      title: 'Cyber Threat Intelligence using Splunk',
      issuer: 'Training Program',
      date: '2025',
      icon: <ShieldCheck size={32} className="text-primary" />
    },
    {
      title: 'Software Engineering Job Simulation',
      issuer: 'JPMorgan Chase (Forage)',
      date: 'April 2026 - May 2026',
      icon: <Award size={32} className="text-accent" />,
      link: '/JPMorgan_Certificate.pdf'
    },
    {
      title: 'Human Computer Interaction',
      issuer: 'NPTEL',
      date: 'Dec 2025 - April 2026',
      icon: <Monitor size={32} className="text-indigo-400" />
    }
  ];

  return (
    <section id="certificates" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Certifications</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6"></div>
          <p className="text-text-muted max-w-2xl mx-auto text-lg">
            Professional certifications and training programs I have completed to enhance my skills.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => {
            const CardWrapper = cert.link ? 'a' : 'div';
            const wrapperProps = cert.link 
              ? { href: cert.link, target: "_blank", rel: "noopener noreferrer" } 
              : {};
              
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <CardWrapper
                  {...wrapperProps}
                  className="card-glass p-8 rounded-3xl hover:border-primary/50 transition-all hover:-translate-y-2 group block h-full flex flex-col"
                >
                  <div className="w-16 h-16 rounded-2xl bg-card border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                    {cert.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-snug">{cert.title}</h3>
                  <p className="text-primary font-medium mb-4">{cert.issuer}</p>
                  
                  <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                    <span className="text-sm text-text-muted font-medium">{cert.date}</span>
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Award size={14} className="text-text group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </CardWrapper>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
