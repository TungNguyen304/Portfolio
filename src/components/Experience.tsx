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
    <section id="experience" className="py-20 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-900/5 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company + exp.position}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <motion.div
                className="glass-card p-6 sm:p-8 relative overflow-hidden group"
                whileHover={{ scale: 1.01, y: -3 }}
                transition={{ duration: 0.2 }}
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-500 via-accent-purple to-accent-pink" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10 pl-4">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    {exp.current && (
                      <span className="px-3 py-1 bg-accent-emerald/20 text-accent-emerald text-xs font-medium rounded-full">
                        Current
                      </span>
                    )}
                    <div className="flex items-center gap-2 text-dark-500 text-sm">
                      <FaCalendar size={12} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-dark-100 mb-2 group-hover:text-primary-400 transition-colors duration-300">
                    {exp.position}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-4 text-primary-400">
                    <FaBriefcase size={14} />
                    <span className="font-medium">{exp.company}</span>
                  </div>
                  
                  <p className="text-dark-400 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
