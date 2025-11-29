"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaGraduationCap, FaCertificate, FaTrophy, FaCalendar } from "react-icons/fa";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-20 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Education & <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <motion.div
              className="glass-card p-6 h-full relative overflow-hidden group"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center flex-shrink-0">
                    <FaGraduationCap className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-dark-100 mb-1">Duy Tan University</h3>
                    <p className="text-primary-400 font-medium text-sm">Information Technology</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-dark-500 mb-5 text-sm">
                  <FaCalendar size={12} />
                  <span>SEP 2019 - SEP 2023</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="glass p-3 rounded-xl">
                    <h4 className="text-sm font-semibold text-dark-200 mb-1">Degree</h4>
                    <p className="text-dark-400 text-xs">Bachelor&apos;s in Software Technology</p>
                  </div>
                  <div className="glass p-3 rounded-xl">
                    <h4 className="text-sm font-semibold text-dark-200 mb-1">GPA</h4>
                    <p className="text-2xl font-bold text-gradient">3.32</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-dark-200 mb-2">Key Areas</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["Software Development", "Web Technologies", "Databases", "Programming"].map((area) => (
                      <span
                        key={area}
                        className="px-2 py-1 bg-dark-800/50 text-dark-300 text-xs rounded border border-dark-700/50"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4"
          >
            <motion.div
              className="glass-card p-5 group"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-emerald to-green-500 flex items-center justify-center">
                  <FaCertificate className="text-white text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-dark-100">TOEIC Certificate</h4>
                  <p className="text-dark-500 text-xs">SEP 2024</p>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-dark-400 text-sm">English Proficiency</p>
                <p className="text-2xl font-bold text-accent-emerald">785</p>
              </div>
            </motion.div>

            <motion.div
              className="glass-card p-5 group"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-pink-500 flex items-center justify-center">
                  <FaTrophy className="text-white text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-dark-100">Scientific Research</h4>
                  <p className="text-dark-500 text-xs">JUL 2023</p>
                </div>
              </div>
              <p className="text-dark-400 text-sm">
                Third prize in scientific research competition at university level
              </p>
            </motion.div>

            <motion.div
              className="glass-card p-5"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <h4 className="text-base font-semibold text-dark-100 mb-3">Languages</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-dark-300 text-sm">Vietnamese</span>
                    <span className="text-primary-400 text-xs">Native</span>
                  </div>
                  <div className="h-1.5 bg-dark-800 rounded-full">
                    <div className="h-full w-full bg-gradient-to-r from-primary-500 to-accent-purple rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-dark-300 text-sm">English</span>
                    <span className="text-primary-400 text-xs">Professional</span>
                  </div>
                  <div className="h-1.5 bg-dark-800 rounded-full">
                    <div className="h-full w-3/4 bg-gradient-to-r from-primary-500 to-accent-purple rounded-full" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
