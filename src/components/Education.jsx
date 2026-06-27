import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';

const Education = () => {
  const educations = [
    {
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      institution: 'Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology',
      location: 'Avadi, Tamil Nadu',
      date: 'Aug 2023 – May 2027',
      score: 'CGPA: 7.87'
    },
    {
      degree: 'Senior Secondary Education',
      institution: 'APBIE Board',
      location: 'Andhra Pradesh, India',
      date: 'Jun 2021 – Mar 2023',
      score: 'Percentage: 81.90%'
    },
    {
      degree: 'Secondary Education',
      institution: 'SSC Board',
      location: 'Andhra Pradesh, India',
      date: 'Jun 2020 – Mar 2021',
      score: 'Percentage: 92.50%'
    }
  ];

  return (
    <section id="education" className="py-24 bg-card/30">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Education</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/10"></div>

          {educations.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center justify-between mb-12 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-card border border-white/20 z-10 shadow-lg text-primary">
                <GraduationCap size={20} />
              </div>

              {/* Empty space for alternate sides */}
              <div className="hidden md:block w-5/12"></div>

              {/* Content card */}
              <div className="w-full md:w-5/12 pl-20 md:pl-0">
                <div className="card-glass p-6 md:p-8 rounded-3xl hover:border-primary/30 transition-all hover:bg-white/[0.03]">
                  <div className="inline-block px-3 py-1 mb-4 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {edu.date}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">{edu.degree}</h3>
                  <h4 className="text-lg text-text-muted mb-2">{edu.institution}</h4>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-4 pt-4 border-t border-white/10 text-sm">
                    <div className="flex items-center gap-1 text-text-muted">
                      <MapPin size={14} />
                      {edu.location}
                    </div>
                    <div className="hidden sm:block text-white/20">•</div>
                    <div className="text-accent font-medium">
                      {edu.score}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
