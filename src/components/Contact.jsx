import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle, XCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-card/30 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6"></div>
          <p className="text-text-muted max-w-2xl mx-auto text-lg">
            Have a question or want to work together? Feel free to reach out.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-5/12"
          >
            <div className="card-glass p-8 rounded-3xl h-full">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <p className="text-text-muted mb-8">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>

              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted font-medium">Email</p>
                    <a href="mailto:charithagajjala1@gmail.com" className="text-white hover:text-primary transition-colors">
                      charithagajjala1@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted font-medium">Phone</p>
                    <p className="text-white">
                      +91-7671859289
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted font-medium">Location</p>
                    <p className="text-white">
                      Avadi, Tamil Nadu, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <a href="https://github.com/charithagajjala" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-text-muted hover:text-white hover:bg-primary/20 border border-white/10 hover:border-primary/50 transition-all">
                  <FaGithub size={18} />
                </a>
                <a href="https://www.linkedin.com/in/charithagajjala123/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-text-muted hover:text-white hover:bg-primary/20 border border-white/10 hover:border-primary/50 transition-all">
                  <FaLinkedin size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-7/12"
          >
            <div className="card-glass p-8 rounded-3xl">
              <form action="https://formsubmit.co/charithagajjala1@gmail.com" method="POST" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="user_name" className="text-sm font-medium text-text">Name</label>
                    <input
                      type="text"
                      id="user_name"
                      name="name"
                      required
                      className="w-full bg-card/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="user_email" className="text-sm font-medium text-text">Email</label>
                    <input
                      type="email"
                      id="user_email"
                      name="email"
                      required
                      className="w-full bg-card/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-text">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    className="w-full bg-card/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                    placeholder="Hello, I'd like to talk about..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-indigo-700 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-colors border border-primary/50 hover:shadow-[0_0_15px_rgba(79,70,229,0.5)]"
                >
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                </button>


              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
