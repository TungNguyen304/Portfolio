"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaCalendar, FaMapMarkerAlt, FaEnvelope, FaPhone, FaGraduationCap, FaTrophy } from "react-icons/fa";

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Completed", value: "12+" },
  { label: "Technologies", value: "20+" },
  { label: "Companies", value: "3" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-dark-100">Who I Am</h3>
            <p className="text-dark-400 leading-relaxed mb-6">
              I am currently working at Haywork Global company as a Full-Stack Developer. 
              My main tech stacks are React, Vue.js, Angular, and Next.js for frontend development. 
              Additionally, I work as a Back-End developer with Node.js, Express, NestJS, MongoDB, and MySQL.
            </p>
            <p className="text-dark-400 leading-relaxed mb-8">
              While working in the company, I have gained significant experience across various projects. 
              I am seeking opportunities to continue developing my skills and contribute more value. 
              My long-term goal is to become a Project Manager or Technical Team Leader.
            </p>

            <motion.div 
              className="grid grid-cols-2 gap-4"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {[
                { icon: FaCalendar, label: "Birthday", value: "30/04/2001" },
                { icon: FaMapMarkerAlt, label: "Location", value: "Da Nang City, Vietnam" },
                { icon: FaEnvelope, label: "Email", value: "nguyenvantung2001dn@gmail.com" },
                { icon: FaPhone, label: "Phone", value: "0789230251" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-400 flex-shrink-0">
                    <item.icon size={16} />
                  </div>
                  <div>
                    <p className="text-dark-500 text-sm">{item.label}</p>
                    <p className="text-dark-200 text-sm font-medium">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="glass-card p-6 text-center glow"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <h4 className="text-3xl font-bold text-gradient mb-2">{stat.value}</h4>
                  <p className="text-dark-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.8 }}
              className="glass-card p-6"
            >
              <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FaGraduationCap className="text-primary-400" />
                Certifications
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-dark-300">Bachelor&apos;s Degree in Software Technology</span>
                  <span className="text-primary-400 text-sm">GPA 3.32</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-dark-300">TOEIC Certificate</span>
                  <span className="text-primary-400 text-sm">785</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.9 }}
              className="glass-card p-6"
            >
              <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FaTrophy className="text-accent-purple" />
                Honors & Awards
              </h4>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Third prize in scientific research competition</span>
                <span className="text-accent-purple text-sm">JUL 2023</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
