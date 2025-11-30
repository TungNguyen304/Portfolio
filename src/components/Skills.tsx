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
  FaStripe,
  FaServer,
  FaTerminal,
  FaLinux,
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
  SiJira,
  SiHtml5,
  SiCss3,
  SiOpenai,
  SiApache,
  SiDocker,
  SiVmware,
  SiNginx,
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
      { name: "Nginx", icon: SiNginx, level: 85 },
      { name: "Docker", icon: SiDocker, level: 85 },
      { name: "Apache", icon: SiApache, level: 82 },
      { name: "Jenkins", icon: FaJenkins, level: 78 },
      { name: "Linux", icon: FaLinux, level: 80 },
      { name: "VMware", icon: SiVmware, level: 78 },
      { name: "MobaXterm", icon: FaTerminal, level: 80 },
      { name: "DreamHost", icon: FaServer, level: 75 },
    ],
  },
  {
    title: "Tools",
    color: "from-yellow-500 to-amber-500",
    skills: [
      { name: "Git", icon: FaGitAlt, level: 92 },
      { name: "Firebase", icon: SiFirebase, level: 85 },
      { name: "Google Maps", icon: FaServer, level: 88 },
      { name: "JIRA", icon: SiJira, level: 85 },
      { name: "WordPress", icon: FaWordpress, level: 82 },
      { name: "Stripe", icon: FaStripe, level: 80 },
      { name: "OpenAI", icon: SiOpenai, level: 75 },
    ],
  },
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
          transition={{ duration: 0.3 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <h3 className={`text-2xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent mb-6`}>
                {category.title}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {category.skills.map((skill, skillIndex) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                      transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    >
                      <motion.div
                        className="glass-card p-4 rounded-xl text-center group hover:border-primary-500/50 transition-all duration-300"
                        whileHover={{ y: -5, scale: 1.05 }}
                      >
                        <div className="flex justify-center mb-3">
                          <Icon className="text-2xl text-primary-400 group-hover:text-primary-300 transition-colors" />
                        </div>
                        <h4 className="text-sm font-semibold text-dark-100 mb-2">{skill.name}</h4>
                        <div className="w-full h-1.5 bg-dark-700 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-primary-500 to-accent-purple"
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                            transition={{ duration: 0.8, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                          />
                        </div>
                        <p className="text-xs text-dark-400 mt-2">{skill.level}%</p>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
