import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.project.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.education.deleteMany();

  // Seed Projects
  const projects = [
    {
      title: "Astra",
      description: "Intelligent testing platform that helps users automatically generate manual test cases from requirements",
      technologies: ["Next.js", "NestJS", "OpenAI API", "GitHub", "TypeORM"],
      featured: true,
      order: 1,
    },
    {
      title: "Xpark",
      description: "App for parking based on linked parking lots - allowing users to exchange parking spots with others",
      technologies: ["React Native", "Node.js", "Firebase", "Socket", "Stripe"],
      liveUrl: "https://apps.apple.com/us/app/x-park/id6478049817",
      featured: true,
      order: 2,
    },
    {
      title: "Family Mart",
      description: "E-commerce platform for buying and selling products online, managing products and stores",
      technologies: ["Next.js", "Node.js", "NestJS", "Nginx"],
      liveUrl: "https://famima.vn/",
      featured: true,
      order: 3,
    },
    {
      title: "AgileAI",
      description: "Automatically generate test cases from requirements and descriptions with imported code files",
      technologies: ["Next.js", "Node.js", "Jenkins", "ChatGPT"],
      liveUrl: "https://agileailabs.com/",
      featured: true,
      order: 4,
    },
  ];

  for (const project of projects) {
    await prisma.project.create({ data: project });
  }

  // Seed Experience
  const experiences = [
    {
      company: "Haywork Global",
      position: "Full-Stack Developer",
      startDate: new Date("2024-11-01"),
      description: "Full Stack Developer skilled in front-end (React) and back-end (Node.js, MongoDB). Building scalable apps.",
      highlights: ["React", "Node.js", "MongoDB", "API Integration"],
      order: 1,
    },
    {
      company: "Freelancer",
      position: "Full-Stack Developer",
      startDate: new Date("2024-08-01"),
      description: "Building and deploying web applications. Skilled in front-end and back-end development.",
      highlights: ["React", "Node.js", "MongoDB", "Nginx"],
      order: 2,
    },
    {
      company: "GMO-Z.COM Runsystem",
      position: "Front End Developer",
      startDate: new Date("2022-08-01"),
      endDate: new Date("2024-11-01"),
      description: "Frontend development with React, Vue, Angular. Project management and deployment.",
      highlights: ["React", "Vue", "Angular", "Customer Management"],
      order: 3,
    },
  ];

  for (const exp of experiences) {
    await prisma.experience.create({ data: exp });
  }

  // Seed Skills
  const skills = [
    { name: "React.js", category: "Frontend", level: 95, order: 1 },
    { name: "Vue.js", category: "Frontend", level: 90, order: 2 },
    { name: "Angular", category: "Frontend", level: 85, order: 3 },
    { name: "Next.js", category: "Frontend", level: 92, order: 4 },
    { name: "TypeScript", category: "Frontend", level: 88, order: 5 },
    { name: "Tailwind CSS", category: "Frontend", level: 90, order: 6 },
    { name: "Node.js", category: "Backend", level: 90, order: 7 },
    { name: "NestJS", category: "Backend", level: 88, order: 8 },
    { name: "Express", category: "Backend", level: 85, order: 9 },
    { name: "MongoDB", category: "Database", level: 88, order: 10 },
    { name: "PostgreSQL", category: "Database", level: 82, order: 11 },
    { name: "Git", category: "DevOps", level: 92, order: 12 },
    { name: "Nginx", category: "DevOps", level: 85, order: 13 },
  ];

  for (const skill of skills) {
    await prisma.skill.create({ data: skill });
  }

  // Seed Education
  const educations = [
    {
      school: "Duy Tan University",
      degree: "Bachelor's",
      field: "Information Technology",
      startDate: new Date("2019-09-01"),
      endDate: new Date("2023-09-01"),
      gpa: "3.32",
      description: "Software Development, Web Technologies, Databases, Programming",
      order: 1,
    },
  ];

  for (const edu of educations) {
    await prisma.education.create({ data: edu });
  }

  console.log("✅ Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
