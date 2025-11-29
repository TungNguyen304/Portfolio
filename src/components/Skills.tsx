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
      { name: "Tailwind", icon: SiTailwindcss, level: 90 },
    ],
  },
  {
    title: "Backend",
    color: "from-accent-emerald to-green-500",
    skills: [
      { name: "Node.js", icon: FaNodeJs, level: 90 },
      { name: "NestJS", icon: SiNestjs, level: 88 },
      { name: "Express", icon: SiExpress, level: 85 },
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
    title: "DevOps",
    color: "from-orange-500 to-red-500",
    skills: [
      { name: "Git", icon: FaGitAlt, level: 92 },
      { name: "Nginx", icon: SiNginx, level: 85 },
      { name: "Jenkins", icon: FaJenkins, level: 78 },
      { name: "Linux", icon: FaLinux, level: 80 },
    ],
  },
  {
    title: "Tools",
    color: "from-yellow-500 to-amber-500",
    skills: [
      { name: "JIRA", icon: SiJira, level: 85 },
      { name: "WordPress", icon: FaWordpress, level: 82 },
      { name: "Stripe", icon: FaStripe, level: 80 },
      { name: "OpenAI", icon: SiOpenai, level: 78 },
    ],
  },
];

const additionalSkills = [
  "JavaScript", "HTML5", "CSS3", "REST APIs", "Scrum/Agile", "Microservices",
  "CI/CD", "Unit Testing", "Problem Solving", "Team Leadership"
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-purple/5 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.4, delay: categoryIndex * 0.1 }}
              className="glass-card p-5"
            >
              <h3 className={`text-lg font-bold mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                {category.title}
              </h3>

              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <skill.icon className="text-dark-400 text-sm" />
                        <span className="text-dark-200 text-sm">{skill.name}</span>
                      </div>
                      <span className="text-dark-500 text-xs">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-dark-800 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 0.8, delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.3 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-10 glass-card p-6"
        >
          <h3 className="text-lg font-bold mb-4 text-center">Additional Skills</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {additionalSkills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.7 + index * 0.03 }}
                className="px-3 py-1.5 glass text-dark-300 text-sm rounded-full hover:text-primary-400 hover:border-primary-500/50 transition-all duration-300"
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
