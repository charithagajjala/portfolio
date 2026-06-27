import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: 'Hand Sign Detection using AI & ML',
      description: 'Real-time hand gesture recognition using computer vision. Developed a computer vision application capable of identifying and interpreting hand gestures in real-time by implementing image preprocessing and gesture classification workflows.',
      technologies: ['Python', 'TensorFlow', 'OpenCV']
    },
    {
      title: 'AI-Based RFID Smart Kitchen Management',
      description: 'IoT-enabled smart kitchen management system leveraging RFID technology for automated ingredient validation, real-time inventory tracking, and database synchronization to minimize wastage.',
      technologies: ['RFID', 'IoT', 'JavaScript', 'HTML', 'CSS', 'Databases']
    },
    {
      title: 'Text-to-Sign Language Translation',
      description: 'Developed a system for converting text input into corresponding sign language representations using Natural Language Processing techniques. Designed an interactive interface to improve communication accessibility.',
      technologies: ['Python', 'NLP', 'HTML', 'CSS', 'JavaScript']
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6"></div>
          <p className="text-text-muted max-w-2xl mx-auto text-lg">
            A showcase of my recent work in Artificial Intelligence, Machine Learning, and Web Development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-glass rounded-3xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_15px_30px_rgba(79,70,229,0.15)] hover:border-primary/50 flex flex-col h-full"
            >
              {/* Content */}
              <div className="p-6 md:p-8 flex-1 flex flex-col z-20">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-muted mb-6 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium bg-white/5 text-text border border-white/10 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>


              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
