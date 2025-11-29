"use client";

import { motion } from "framer-motion";
import { FaGithub, FaFacebook, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { HiDownload, HiArrowDown } from "react-icons/hi";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-dark-950 to-accent-purple/10" />
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-block"
          >
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-primary-400 via-accent-purple to-accent-pink p-1 glow-accent">
              <div className="w-full h-full rounded-full bg-dark-900 flex items-center justify-center">
                <span className="text-5xl font-bold text-gradient">NVT</span>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary-400 text-lg mb-4 font-medium tracking-wide"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl sm:text-7xl font-bold mb-6"
          >
            <span className="text-gradient">Nguyễn Văn Tùng</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="text-2xl sm:text-3xl font-semibold text-dark-200">
              FullStack Developer
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-dark-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Passionate Full-Stack Developer with expertise in React, Vue, Angular, and Node.js. 
            Currently working at Haywork Global, building scalable applications and delivering 
            exceptional user experiences. Aspiring to become a Technical Lead or Project Manager.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <a
              href="#contact"
              className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 flex items-center gap-2"
            >
              <FaEnvelope />
              Contact Me
            </a>
            <a
              href="/Nguyen-Van-Tung-CV.pdf"
              download
              className="px-8 py-4 glass-card text-white rounded-xl font-semibold hover:bg-dark-700/50 transition-all duration-300 flex items-center gap-2"
            >
              <HiDownload />
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex justify-center gap-6"
          >
            {[
              { icon: FaEnvelope, href: "mailto:nguyenvantung2001dn@gmail.com", label: "Email" },
              { icon: FaPhone, href: "tel:0789230251", label: "Phone" },
              { icon: FaFacebook, href: "https://web.facebook.com/tung.nguyen.451370/", label: "Facebook" },
              { icon: FaMapMarkerAlt, href: "#contact", label: "Location" },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-12 h-12 glass-card flex items-center justify-center text-dark-400 hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-dark-400 hover:text-primary-400 transition-colors"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <HiArrowDown size={32} />
      </motion.a>
    </section>
  );
}
