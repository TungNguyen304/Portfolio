"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaDownload } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-accent-purple/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={mounted ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.1 }}
          className="mb-6"
        >
          <div className="w-28 h-28 sm:w-36 sm:h-36 mx-auto rounded-full bg-gradient-to-br from-primary-500 via-accent-purple to-accent-pink p-1">
            <div className="w-full h-full rounded-full bg-dark-900 flex items-center justify-center">
              <span className="text-3xl sm:text-4xl font-bold text-gradient">NVT</span>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={mounted ? { opacity: 0, y: 15 } : { opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.1, delay: 0.02 }}
          className="text-primary-400 text-base sm:text-lg font-medium mb-3"
        >
          Hello, I&apos;m
        </motion.p>

        <motion.h1
          initial={mounted ? { opacity: 0, y: 15 } : { opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.1, delay: 0.04 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4"
        >
          <span className="text-gradient">Nguyễn Văn Tùng</span>
        </motion.h1>

        <motion.h2
          initial={mounted ? { opacity: 0, y: 15 } : { opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.1, delay: 0.03 }}
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-dark-200 mb-5"
        >
          FullStack Developer
        </motion.h2>

        <motion.p
          initial={mounted ? { opacity: 0, y: 15 } : { opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.1, delay: 0.05 }}
          className="text-dark-400 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Passionate Full-Stack Developer with expertise in React, Vue, Angular, and Node.js. 
          Currently working at Haywork Global, building scalable applications and delivering exceptional user experiences.
          Aspiring to become a Technical Lead or Project Manager.
        </motion.p>

        <motion.div
          initial={mounted ? { opacity: 0, y: 15 } : { opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.1, delay: 0.08 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#contact"
            className="px-7 py-3.5 bg-gradient-to-r from-primary-500 to-accent-purple text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 flex items-center gap-2.5"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaEnvelope size={16} />
            Contact Me
          </motion.a>

          <motion.a
            href="/Nguyen-Van-Tung-CV.pdf"
            download
            className="px-7 py-3.5 glass-card text-dark-200 rounded-xl font-semibold hover:bg-dark-700/50 transition-all duration-300 flex items-center gap-2.5"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaDownload size={16} />
            Download CV
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-dark-600 rounded-full flex items-start justify-center p-1"
          >
            <motion.div className="w-1.5 h-2.5 bg-primary-400 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
