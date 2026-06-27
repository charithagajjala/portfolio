import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineering Virtual Experience',
      company: 'JPMorgan Chase (Forage)',
      date: 'May 2026',
      description: 'Worked on Spring Boot microservice workflows for transaction processing simulations. Explored transaction validation and persistence concepts using Spring Data JPA and H2 Database. Connected backend services using REST API integrations.',
      skills: ['Spring Boot', 'REST APIs', 'Spring Data JPA', 'H2 Database', 'Transaction Processing']
    }
  ];

  return (
    <section id="experience" className="py-24 bg-card/30">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Experience</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline vertical line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row items-center justify-between mb-12 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-card border-4 border-primary z-10 shadow-[0_0_15px_rgba(79,70,229,0.5)]">
                <Briefcase size={16} className="text-primary" />
              </div>

              {/* Empty space for alternate sides */}
              <div className="hidden md:block w-5/12"></div>

              {/* Content card */}
              <div className="w-full md:w-5/12 pl-12 md:pl-0">
                <div className="card-glass p-6 md:p-8 rounded-3xl hover:border-primary/30 transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-center gap-2 text-accent mb-2">
                    <Calendar size={16} />
                    <span className="text-sm font-medium">{exp.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                  <h4 className="text-lg text-primary font-medium mb-4">{exp.company}</h4>
                  <p className="text-text-muted mb-6 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary border border-primary/20 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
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

export default Experience;
