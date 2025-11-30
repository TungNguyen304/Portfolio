"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaExternalLinkAlt, FaUsers, FaCode } from "react-icons/fa";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";

const projects = [
  {
    name: "Astra",
    role: "Full Stack Developer (Next.js + NestJS)",
    period: "SEP 2025 - Present",
    description: "Astra is an intelligent testing platform that helps users automatically generate manual test cases from requirements, while also storing and managing those requirements in one place.",
    technologies: ["Next.js", "NestJS", "OpenAI API", "GitHub", "TypeORM", "HeroUI", "Nginx"],
    teamSize: 8,
    featured: true,
  },
  {
    name: "Xpark",
    role: "Backend Developer (Node.js)",
    period: "JUL 2025 - OCT 2025",
    description: "An app for parking that's based on linked parking lots shown on a map - allowing users to exchange parking spots with others, make payments when parking.",
    technologies: ["React Native", "Node.js", "Firebase", "Socket", "Stripe"],
    teamSize: 4,
    link: "https://apps.apple.com/us/app/x-park/id6478049817",
    featured: true,
  },
  {
    name: "Family Mart",
    role: "Freelance Full Stack Developer",
    period: "NOV 2024 - JUL 2025",
    description: "E-commerce platform for buying and selling products online, managing products, stores, and recruitment.",
    technologies: ["Next.js", "Node.js", "NestJS", "Nginx"],
    teamSize: 5,
    link: "https://famima.vn/",
    featured: true,
  },
  {
    name: "AgileAI",
    role: "Frontend Developer (Next.js)",
    period: "NOV 2024 - Present",
    description: "Allows users to automatically generate test cases from requirements and descriptions, accompanied by imported code files.",
    technologies: ["Next.js", "Node.js", "Jenkins", "ChatGPT"],
    teamSize: 7,
    link: "https://agileailabs.com/",
    featured: true,
  },
  {
    name: "STours",
    role: "Freelance Backend Developer",
    period: "MAR 2025 - Present",
    description: "Website to manage customers, sellers, operators and tour guides. Tour booking and tour distribution platform.",
    technologies: ["React.js", "Node.js", "NestJS", "Nginx", "PM2"],
    teamSize: 10,
    link: "https://stour.devflow.io.vn/",
    featured: true,
  },
  {
    name: "Cryptonomics",
    role: "Frontend Developer (Angular)",
    period: "MAR 2023 - AUG 2024",
    description: "A cryptocurrency trading application where users can register, login, and perform trading operations including Buy/Sell orders.",
    technologies: ["Angular", "Java Spring", "PostgreSQL", "MySQL", "REST APIs"],
    teamSize: 20,
    link: "https://ex.z.com/",
    featured: true,
  },
  {
    name: "ShadeOfHue",
    role: "WordPress Developer",
    period: "FEB 2025 - Present",
    description: "Website to manage and sell testing courses to students.",
    technologies: ["WordPress", "XAMPP", "Apache", "SQL"],
    teamSize: 4,
    link: "https://shadeofhue.com/",
    featured: true,
  },
  {
    name: "MEO",
    role: "Frontend Developer",
    period: "SEP 2024 - NOV 2024",
    description: "Allows users to create a store on Google Maps through MEO, manage and control the store.",
    technologies: ["Ruby", "Rails", "jQuery", "Google Maps API"],
    teamSize: 20,
    featured: true,
  },
  {
    name: "Oyaizu",
    role: "Frontend Developer (Vue.js)",
    period: "AUG 2024 - SEP 2024",
    description: "Membership and store management system that allows people to search and view store information.",
    technologies: ["Vue 3", "PHP", "Nginx", "Google Maps"],
    teamSize: 10,
    featured: true,
  },
  {
    name: "HousePay",
    role: "Frontend Developer (Vue.js)",
    period: "AUG 2022 - FEB 2023",
    description: "System for managing store businesses with management, payment, and deposit functions.",
    technologies: ["Vue 3", "PHP", "Nginx"],
    teamSize: 10,
    featured: true,
  },
  {
    name: "Green Destination",
    role: "Frontend Developer (React.js)",
    period: "SEP 2022 - JAN 2023",
    description: "System for managing tourist destinations that meet safety and environmentally friendly standards.",
    technologies: ["React", "Java Spring", "Lowcode"],
    teamSize: 8,
    featured: true,
  },
  {
    name: "Marketing Platform",
    role: "Frontend Developer (React.js)",
    period: "JAN 2022 - AUG 2022",
    description: "Platform for managing marketing campaigns and analyzing performance metrics.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    teamSize: 6,
    featured: true,
  },
];

const featuredProjects = projects.filter((p) => p.featured);

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="projects" className="py-20 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-purple/5 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
          <p className="text-dark-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            A comprehensive showcase of my recent and notable projects, demonstrating my expertise across multiple technologies and domains
          </p>
        </motion.div>

        <div className="space-y-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full glass-card p-6 rounded-xl text-left group hover:border-primary-500/50 transition-all duration-300"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-2">
                      <h3 className="text-lg sm:text-xl font-bold text-dark-100 group-hover:text-primary-400 transition-colors">
                        {project.name}
                      </h3>
                      {project.featured && (
                        <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-xs font-medium rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-dark-500 text-xs sm:text-sm mb-3">{project.period}</p>
                    <p className="text-dark-300 text-sm line-clamp-2">{project.description}</p>
                  </div>
                  <div className="text-primary-400 flex-shrink-0">
                    {expandedIndex === index ? <HiChevronUp size={24} /> : <HiChevronDown size={24} />}
                  </div>
                </div>
              </motion.button>

              {expandedIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="glass-card p-6 rounded-b-xl border-t-0 space-y-4"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-dark-200 mb-2">Role & Responsibility</h4>
                    <p className="text-sm text-dark-400">{project.role}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-dark-200 mb-2">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-dark-800/50 text-dark-300 text-xs rounded-full border border-dark-700/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-dark-400">
                    <div className="flex items-center gap-1">
                      <FaUsers size={14} />
                      <span>{project.teamSize} members</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaCode size={14} />
                      <span>{project.technologies.length} technologies</span>
                    </div>
                  </div>

                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors text-sm font-medium"
                      whileHover={{ x: 3 }}
                    >
                      View Live <FaExternalLinkAlt size={12} />
                    </motion.a>
                  )}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
