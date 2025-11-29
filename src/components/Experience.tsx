"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaBriefcase, FaCalendar } from "react-icons/fa";

const experiences = [
  {
    company: "Haywork Global",
    position: "Full-Stack Developer",
    period: "NOV 2024 - Present",
    description: "Full Stack Developer skilled in front-end (React) and back-end (Node.js, MongoDB). Experienced in building scalable apps, integrating APIs, using Git, and resolving issues. Strong communicator and problem solver.",
    current: true,
  },
  {
    company: "Freelancer",
    position: "Full-Stack Developer",
    period: "AUG 2024 - Present",
    description: "Freelance Full Stack Developer with experience in building and deploying web applications. Skilled in front-end (React) and back-end (Node.js, MongoDB) development, API integration, and deployment using Nginx. Strong problem solver with excellent communication skills, delivering custom solutions to clients.",
    current: true,
  },
  {
    company: "GMO-Z.COM Runsystem",
    position: "Front End Developer",
    period: "AUG 2022 - NOV 2024",
    description: "Undertake jobs such as develop, exchange contributions with customers on projects, manage and directly deploy. With the main role of React, Vue, Angular developer.",
    current: false,
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-900/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-500 via-accent-purple to-accent-pink hidden md:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company + exp.position}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 md:mb-16 ${
                index % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-auto"
              }`}
            >
              <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <motion.div
                  className="glass-card p-6 lg:p-8 relative overflow-hidden group"
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      {exp.current && (
                        <span className="px-3 py-1 bg-accent-emerald/20 text-accent-emerald text-xs font-medium rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-dark-100 mb-2 group-hover:text-gradient transition-all duration-300">
                      {exp.position}
                    </h3>
                    
                    <div className="flex items-center gap-2 mb-4 text-primary-400">
                      <FaBriefcase size={14} />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4 text-dark-500 text-sm">
                      <FaCalendar size={12} />
                      <span>{exp.period}</span>
                    </div>
                    
                    <p className="text-dark-400 leading-relaxed text-left">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              </div>

              <div className="absolute left-1/2 transform -translate-x-1/2 top-8 hidden md:flex">
                <motion.div
                  className="w-4 h-4 rounded-full bg-gradient-to-r from-primary-500 to-accent-purple border-4 border-dark-900"
                  whileHover={{ scale: 1.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
