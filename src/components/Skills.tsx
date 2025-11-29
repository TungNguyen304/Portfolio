"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  FaReact,
  FaVuejs,
  FaAngular,
  FaNodeJs,
  FaGitAlt,
  FaWordpress,
  FaLinux,
  FaStripe,
  FaJenkins,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiNestjs,
  SiExpress,
  SiFirebase,
  SiNginx,
  SiJira,
  SiHtml5,
  SiCss3,
  SiPython,
  SiOpenai,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend",
    color: "from-primary-500 to-cyan-500",
    skills: [
      { name: "React.js", icon: FaReact, level: 95 },
      { name: "Vue.js", icon: FaVuejs, level: 90 },
      { name: "Angular", icon: FaAngular, level: 85 },
      { name: "Next.js", icon: SiNextdotjs, level: 92 },
      { name: "TypeScript", icon: SiTypescript, level: 88 },
      { name: "JavaScript", icon: SiJavascript, level: 95 },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: 90 },
      { name: "HTML5", icon: SiHtml5, level: 95 },
      { name: "CSS3", icon: SiCss3, level: 92 },
    ],
  },
  {
    title: "Backend",
    color: "from-accent-emerald to-green-500",
    skills: [
      { name: "Node.js", icon: FaNodeJs, level: 90 },
      { name: "NestJS", icon: SiNestjs, level: 88 },
      { name: "Express.js", icon: SiExpress, level: 85 },
      { name: "Python", icon: SiPython, level: 70 },
    ],
  },
  {
    title: "Database",
    color: "from-accent-purple to-pink-500",
    skills: [
      { name: "MongoDB", icon: SiMongodb, level: 88 },
      { name: "MySQL", icon: SiMysql, level: 85 },
      { name: "PostgreSQL", icon: SiPostgresql, level: 82 },
      { name: "Firebase", icon: SiFirebase, level: 85 },
    ],
  },
  {
    title: "DevOps & Tools",
    color: "from-orange-500 to-red-500",
    skills: [
      { name: "Git", icon: FaGitAlt, level: 92 },
      { name: "Nginx", icon: SiNginx, level: 85 },
      { name: "Jenkins", icon: FaJenkins, level: 78 },
      { name: "Linux", icon: FaLinux, level: 80 },
      { name: "JIRA", icon: SiJira, level: 85 },
    ],
  },
  {
    title: "Other",
    color: "from-yellow-500 to-amber-500",
    skills: [
      { name: "WordPress", icon: FaWordpress, level: 82 },
      { name: "Stripe", icon: FaStripe, level: 80 },
      { name: "OpenAI API", icon: SiOpenai, level: 78 },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-purple/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
          <p className="text-dark-400 mt-6 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise across different domains
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="glass-card p-6"
            >
              <h3 className={`text-xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.title}
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <skill.icon className="text-dark-400 text-lg" />
                        <span className="text-dark-200 text-sm font-medium">{skill.name}</span>
                      </div>
                      <span className="text-dark-500 text-xs">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.3 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 glass-card p-8"
        >
          <h3 className="text-xl font-bold mb-6 text-center">Additional Competencies</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Scrum/Agile",
              "REST APIs",
              "Web Services",
              "Microservices",
              "CI/CD",
              "Unit Testing",
              "Problem Solving",
              "Team Leadership",
              "Client Communication",
              "Project Management",
              "Code Review",
              "Performance Optimization",
            ].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.9 + index * 0.05 }}
                className="px-4 py-2 glass text-dark-300 text-sm rounded-full hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300 cursor-default"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
