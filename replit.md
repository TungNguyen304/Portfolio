# Nguyen Van Tung - Professional CV Website

## Overview
A modern, dark-themed personal CV/portfolio website for Nguyễn Văn Tùng, a FullStack Developer. Built with Next.js 14, React, TypeScript, Tailwind CSS, and Framer Motion for smooth animations.

## Project Structure
```
├── src/
│   ├── app/
│   │   ├── globals.css           # Global styles, Tailwind imports, custom utilities
│   │   ├── layout.tsx            # Root layout with metadata
│   │   └── page.tsx              # Main page composing all sections
│   └── components/
│       ├── Navbar.tsx            # Navigation with smooth scroll links
│       ├── Hero.tsx              # Hero section with name, title, CTA buttons
│       ├── About.tsx             # About section with stats and certifications
│       ├── Experience.tsx        # Work experience timeline
│       ├── Projects.tsx          # Project cards with filtering
│       ├── Skills.tsx            # Skills with animated progress bars
│       ├── Education.tsx         # Education and certifications
│       ├── Contact.tsx           # Contact form and info
│       └── Footer.tsx            # Footer with social links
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
- **Lightning Fast**: Static content, no database queries, optimized for speed
- **Optimized Performance**: Next.js with server-side rendering and minimal dependencies

## Technologies Used
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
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
- November 30, 2025: Replaced with real outer space background image (NASA Hubble quality)
- November 30, 2025: Added 3D space with real stars and planets (Earth, Mars, Jupiter)
- November 30, 2025: Added outer space background with real twinkling stars (solid dark color, no color transitions)
- November 30, 2025: Sped up all animations - information now appears 2x faster throughout the page
- November 30, 2025: Simplified background design - removed nebula drifts and color cycling for cleaner look
- November 30, 2025: Added animated outer space background (nebula effects, twinkling stars, drifting star fields)
- November 30, 2025: Added automatic continuous color animations throughout the page (floating orbs, gradient shifts, pulsing glows)
- November 30, 2025: Redesigned projects section with 3-column grid layout (no collapse/expand), clickable project names open live links
- November 30, 2025: Displayed all 12 projects in portfolio (was only showing 4 featured)
- November 30, 2025: Reverted to fast, static version - removed database and admin functionality for maximum speed
- November 30, 2025: Cleaned up all unnecessary packages (Prisma, database, email services)
- November 30, 2025: Restored hardcoded data in all components for instant page loads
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
