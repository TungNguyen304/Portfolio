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
  },
  {
    name: "Cryptonomics",
    role: "Frontend Developer (Angular)",
    period: "MAR 2023 - AUG 2024",
    description: "A cryptocurrency trading application where users can register, login, and perform trading operations including Buy/Sell orders.",
    technologies: ["Angular", "Java Spring", "PostgreSQL", "MySQL", "REST APIs"],
    teamSize: 20,
    link: "https://ex.z.com/",
  },
  {
    name: "ShadeOfHue",
    role: "WordPress Developer",
    period: "FEB 2025 - Present",
    description: "Website to manage and sell testing courses to students.",
    technologies: ["WordPress", "XAMPP", "Apache", "SQL"],
    teamSize: 4,
    link: "https://shadeofhue.com/",
  },
  {
    name: "MEO",
    role: "Frontend Developer",
    period: "SEP 2024 - NOV 2024",
    description: "Allows users to create a store on Google Maps through MEO, manage and control the store.",
    technologies: ["Ruby", "Rails", "jQuery", "Google Maps API"],
    teamSize: 20,
  },
  {
    name: "Oyaizu",
    role: "Frontend Developer (Vue.js)",
    period: "AUG 2024 - SEP 2024",
    description: "Membership and store management system that allows people to search and view store information.",
    technologies: ["Vue 3", "PHP", "Nginx", "Google Maps"],
    teamSize: 10,
  },
  {
    name: "HousePay",
    role: "Frontend Developer (Vue.js)",
    period: "AUG 2022 - FEB 2023",
    description: "System for managing store businesses with management, payment, and deposit functions.",
    technologies: ["Vue 3", "PHP", "Nginx"],
    teamSize: 10,
  },
  {
    name: "Green Destination",
    role: "Frontend Developer (React.js)",
    period: "SEP 2022 - JAN 2023",
    description: "System for managing tourist destinations that meet safety and environmentally friendly standards.",
    technologies: ["React", "Java Spring", "Lowcode"],
    teamSize: 6,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showAll, setShowAll] = useState(false);

  const displayedProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <section id="projects" className="py-20 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-purple mx-auto rounded-full" />
          <p className="text-dark-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            A showcase of my professional work across various industries and technologies
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group"
            >
              <motion.div
                className={`glass-card p-5 h-full flex flex-col relative overflow-hidden ${
                  project.featured ? "border-primary-500/30" : ""
                }`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {project.featured && (
                  <div className="absolute top-0 right-0 px-2 py-1 bg-gradient-to-r from-primary-500 to-accent-purple text-xs font-medium rounded-bl-lg">
                    Featured
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-2 gap-2">
                    <h3 className="text-lg font-bold text-dark-100 group-hover:text-primary-400 transition-colors duration-300">
                      {project.name}
                    </h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-dark-500 hover:text-primary-400 transition-colors flex-shrink-0 mt-1"
                      >
                        <FaExternalLinkAlt size={12} />
                      </a>
                    )}
                  </div>

                  <p className="text-primary-400 text-xs font-medium mb-1">{project.role}</p>
                  <p className="text-dark-500 text-xs mb-3">{project.period}</p>

                  <p className="text-dark-400 text-sm leading-relaxed mb-3 flex-1 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-dark-800/50 text-dark-300 text-xs rounded border border-dark-700/50"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-0.5 bg-dark-800/50 text-dark-500 text-xs rounded border border-dark-700/50">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-dark-500 text-xs pt-3 border-t border-dark-700/50">
                    <div className="flex items-center gap-1.5">
                      <FaUsers size={10} />
                      <span>{project.teamSize}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FaCode size={10} />
                      <span>{project.technologies.length} techs</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {projects.length > 6 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-10"
          >
            <motion.button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 glass-card text-dark-200 rounded-xl font-medium hover:bg-dark-700/50 transition-all duration-300 inline-flex items-center gap-2"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {showAll ? (
                <>
                  Show Less <HiChevronUp size={18} />
                </>
              ) : (
                <>
                  View All ({projects.length}) <HiChevronDown size={18} />
                </>
              )}
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
