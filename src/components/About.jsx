import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Award, BookOpen, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Projects', value: '3+', icon: <Code2 className="text-primary mb-2" size={24} /> },
    { label: 'Certifications', value: '3+', icon: <Award className="text-accent mb-2" size={24} /> },
    { label: 'CGPA', value: '7.87', icon: <BookOpen className="text-primary mb-2" size={24} /> },
    { label: 'Years Learning', value: '3+', icon: <Clock className="text-accent mb-2" size={24} /> },
  ];

  return (
    <section id="about" className="py-24 bg-card/30">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-3xl blur-xl opacity-20 transform rotate-6"></div>
              <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 bg-card p-2">
                <div className="w-full h-full bg-slate-800 rounded-2xl overflow-hidden relative group">
                  {/* Placeholder for Profile Image */}
                  <img
                    src="/Charitha_Pic.jpg"
                    alt="Charitha Gajjala"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500"></div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-7/12"
          >
            <h3 className="text-2xl font-semibold text-white mb-6">
              Computer Science Engineering student passionate about software development and AI.
            </h3>
            <p className="text-text-muted text-lg mb-6 leading-relaxed">
              I am currently pursuing my Bachelor of Technology in Computer Science and Engineering at Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology. My technical journey is driven by a deep interest in Java development, Artificial Intelligence, Machine Learning, IoT, and Full Stack Development.
            </p>
            <p className="text-text-muted text-lg mb-10 leading-relaxed">
              I am highly interested in solving real-world problems using intelligent software solutions. With a strong analytical mindset, I am continuously learning new technologies and adapting to modern software practices to build efficient and scalable applications.
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="card-glass p-5 rounded-2xl flex flex-col items-center justify-center text-center group hover:bg-white/5 transition-colors"
                >
                  {stat.icon}
                  <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{stat.value}</h4>
                  <p className="text-sm text-text-muted">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
