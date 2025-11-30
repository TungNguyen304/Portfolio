# Nguyen Van Tung - Professional CV Website

## Overview
A modern, dark-themed personal CV/portfolio website for Nguyễn Văn Tùng, a FullStack Developer. Built with Next.js 14, React, TypeScript, Tailwind CSS, and Framer Motion for smooth animations.

## Project Structure
```
├── src/
│   ├── app/
│   │   ├── globals.css           # Global styles, Tailwind imports, custom utilities
│   │   ├── layout.tsx            # Root layout with metadata
│   │   ├── page.tsx              # Main page composing all sections
│   │   ├── admin/                # Admin dashboard
│   │   │   └── page.tsx          # Admin dashboard with data management
│   │   └── api/                  # Backend API routes
│   │       ├── auth/login        # Authentication endpoint
│   │       ├── contact/          # Contact form submissions
│   │       ├── projects/         # Projects CRUD operations
│   │       ├── experience/       # Experience data
│   │       ├── skills/           # Skills data
│   │       └── education/        # Education data
│   ├── components/
│   │   ├── Navbar.tsx            # Navigation with admin button
│   │   ├── Hero.tsx              # Hero section with name, title, CTA buttons
│   │   ├── About.tsx             # About section with stats and certifications
│   │   ├── Experience.tsx        # Work experience timeline
│   │   ├── Projects.tsx          # Project cards with filtering
│   │   ├── Skills.tsx            # Skills with animated progress bars
│   │   ├── Education.tsx         # Education and certifications
│   │   ├── Contact.tsx           # Contact form with database integration
│   │   └── Footer.tsx            # Footer with social links
│   └── lib/
│       └── auth.ts               # Authentication utilities
├── prisma/
│   └── schema.prisma             # Database schema with Prisma ORM
├── scripts/
│   └── seed.ts                   # Database seeding script
├── public/
│   └── Nguyen-Van-Tung-CV.pdf    # Downloadable CV file
├── package.json                  # Dependencies and scripts
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS customization
├── tsconfig.json                 # TypeScript configuration
└── postcss.config.js             # PostCSS configuration
```

## Key Features
- **Dark Theme**: Elegant dark color scheme with gradient accents
- **Responsive Design**: Mobile-first, works on all devices
- **Smooth Animations**: Framer Motion for section reveals and interactions
- **Interactive Components**: Skill bars, project cards, hover effects
- **Downloadable CV**: PDF download button
- **Admin Dashboard**: Manage all portfolio content (projects, experience, skills, education)
- **Contact Form**: Saves submissions to database and sends email notifications
- **Database-Backed**: PostgreSQL with Prisma ORM for content management
- **Optimized Performance**: Next.js with server-side rendering

## Technologies Used
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Database**: PostgreSQL (Neon) with Prisma ORM
- **Authentication**: JWT tokens with bcryptjs hashing
- **Email**: Nodemailer for contact notifications
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion
- **Icons**: React Icons (FontAwesome, Simple Icons, Hero Icons)
- **Fonts**: Inter (sans-serif), JetBrains Mono (monospace)

## Running the Project
```bash
npm run dev  # Development server on port 5000
npm run build  # Production build
npm start  # Production server
```

## Recent Changes
- November 30, 2025: Created fully functional admin dashboard with database-backed content management
- November 30, 2025: Built contact form that saves to database and sends email notifications
- November 30, 2025: Created API endpoints for Projects, Experience, Skills, Education, and Contacts
- November 30, 2025: Seeded database with all portfolio data (4 projects, 3 experiences, 13 skills, 1 education)
- November 29, 2025: Fixed Framer Motion SSR rendering issues in Hero component using mounted state check
- November 29, 2025: Updated next.config.js with additional allowed dev origins for proper iframe display
- November 2025: Initial website creation with all sections

## Design Decisions
- Used glass morphism effects for card components
- Gradient text for important headings
- Staggered animations for visual appeal
- Dark mode only (matches developer aesthetic)
- Accent colors: Primary blue, Purple, Pink, Emerald

## User Preferences
- Professional, modern design aesthetic
- Information from CV accurately represented
- Easy navigation with smooth scrolling
- Downloadable CV functionality
