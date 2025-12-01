"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaCalendar, FaMapMarkerAlt, FaEnvelope, FaPhone, FaGraduationCap, FaTrophy } from "react-icons/fa";

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects", value: "12+" },
  { label: "Technologies", value: "20+" },
  { label: "Companies", value: "3" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.15 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.2, delay: 0.05 }}
          >
            <h3 className="text-xl font-semibold mb-4 text-dark-100">Who I Am</h3>
            <p className="text-dark-400 leading-relaxed mb-4 text-sm sm:text-base">
              I am currently working at Haywork Global company as a Full-Stack Developer. 
              My main tech stacks are React, Vue.js, Angular, and Next.js for frontend development. 
              Additionally, I work as a Back-End developer with Node.js, Express, NestJS, MongoDB, and MySQL.
            </p>
            <p className="text-dark-400 leading-relaxed mb-6 text-sm sm:text-base">
              I have gained significant experience across various projects. 
              My long-term goal is to become a Project Manager or Technical Team Leader.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: FaCalendar, label: "Birthday", value: "30/04/2001" },
                { icon: FaMapMarkerAlt, label: "Location", value: "Da Nang, Vietnam" },
                { icon: FaEnvelope, label: "Email", value: "nguyenvantung2001dn@gmail.com" },
                { icon: FaPhone, label: "Phone", value: "0789230251" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-400 flex-shrink-0">
                    <item.icon size={14} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-dark-500 text-xs">{item.label}</p>
                    <p className="text-dark-200 text-xs sm:text-sm font-medium truncate">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.2, delay: 0.04 }}
            className="space-y-5"
          >
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ delay: 0.15 + index * 0.03 }}
                  className="glass-card p-4 text-center"
                >
                  <h4 className="text-2xl sm:text-3xl font-bold text-gradient mb-1">{stat.value}</h4>
                  <p className="text-dark-400 text-xs">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ delay: 0.25 }}
              className="glass-card p-5"
            >
              <h4 className="text-base font-semibold mb-3 flex items-center gap-2">
                <FaGraduationCap className="text-primary-400" />
                Certifications
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-dark-300">Bachelor&apos;s Degree in Software</span>
                  <span className="text-primary-400 text-xs font-medium">GPA 3.32</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-dark-300">TOEIC Certificate</span>
                  <span className="text-primary-400 text-xs font-medium">785</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-5"
            >
              <h4 className="text-base font-semibold mb-3 flex items-center gap-2">
                <FaTrophy className="text-accent-purple" />
                Awards
              </h4>
              <div className="flex justify-between items-center text-sm">
                <span className="text-dark-300">Third prize - Scientific research</span>
                <span className="text-accent-purple text-xs font-medium">JUL 2023</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
