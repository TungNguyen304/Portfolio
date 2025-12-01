# Nguyễn Văn Tùng - Professional CV Website

A modern, dark-themed personal portfolio and CV website built with **Next.js 14**, **React**, **TypeScript**, and **Tailwind CSS**. Features smooth animations, transparent UI components, and a stunning starfield background.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Git

### Installation

1. **Clone or download the project**
```bash
git clone <repository-url>
cd cv-website
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5000`

## 📋 Commands

```bash
# Development server (with hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## ✨ Features

- **Dark Theme**: Modern dark color scheme with blue, purple, and pink gradients
- **Responsive Design**: Mobile-first, optimized for all screen sizes
- **Smooth Animations**: Framer Motion for elegant page transitions
- **Transparent Components**: Glassmorphism design with subtle borders
- **Starfield Background**: Beautiful animated space background
- **Interactive Elements**: Hover effects, smooth scrolling, clickable project links
- **Skills & Progress**: Visual skill representations with animated progress bars
- **Downloadable CV**: Direct PDF download button
- **Fast Performance**: Static content, zero database queries, optimized bundle

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css              # Global styles, Tailwind, custom utilities
│   ├── layout.tsx               # Root layout with metadata
│   └── page.tsx                 # Main page (composition of sections)
│
├── components/
│   ├── Navbar.tsx               # Navigation with smooth scroll links
│   ├── Hero.tsx                 # Hero section with intro and CTA buttons
│   ├── About.tsx                # About section with stats and certifications
│   ├── Experience.tsx           # Work experience timeline
│   ├── Projects.tsx             # Project portfolio (3-column grid)
│   ├── Skills.tsx               # Technical skills with progress bars
│   ├── Education.tsx            # Education and awards
│   ├── Contact.tsx              # Contact form and information
│   ├── Footer.tsx               # Footer with social links
│   └── RealisticSpace.tsx       # Space background component
│
public/
├── space-bg.jpg                 # Starfield background image
└── Nguyen-Van-Tung-CV.pdf       # Downloadable CV file

Configuration Files:
├── next.config.js               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS theme customization
├── tsconfig.json                # TypeScript configuration
└── postcss.config.js            # PostCSS configuration
```

## 🛠️ Technologies Used

### Core Stack
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library

### Additional Libraries
- **React Icons** - Icon library (FontAwesome, Simple Icons)
- **Three.js** - 3D graphics (optional background effects)
- **Supabase JS** - Backend support (optional)

### Development Tools
- **ESLint** - Code linting
- **Autoprefixer** - CSS vendor prefixes
- **PostCSS** - CSS transformation

## 🎨 Customization

### Update Content

1. **Hero Section** - Edit `src/components/Hero.tsx`
2. **About Section** - Edit `src/components/About.tsx`
3. **Projects** - Edit `src/components/Projects.tsx`
4. **Skills** - Edit `src/components/Skills.tsx`
5. **Experience** - Edit `src/components/Experience.tsx`
6. **Contact Info** - Edit `src/components/Contact.tsx`

### Change Colors

Edit the color gradients in `tailwind.config.ts`:
- `primary-*` - Blue accent colors
- `accent-purple` - Purple highlights
- `accent-pink` - Pink highlights
- `accent-emerald` - Green accents

### Replace Background Image

Place your starfield image in `public/space-bg.jpg` (recommended size: 1920x1080 or larger)

## 📄 Sections

### Navigation
- Smooth scroll links to all sections
- Sticky header with navigation menu
- Mobile-responsive hamburger menu

### Hero
- Profile avatar with gradient border
- Name with gradient text effect
- Professional headline and bio
- CTA buttons (Contact & Download CV)

### About
- Professional introduction
- Key statistics (experience, projects, technologies)
- Contact information
- Certifications and awards

### Experience
- Work history timeline
- Company details and roles
- Key responsibilities and achievements

### Projects
- 3-column grid layout (responsive)
- 12+ featured projects
- Project descriptions and technologies
- Clickable links to live projects
- Team size and tech stack info

### Skills
- 5 categories: Frontend, Backend, Database, DevOps, Tools
- Animated progress bars for each skill
- Proficiency levels (0-100%)
- Smooth reveal animations

### Education
- University information and degree
- GPA and major
- Certifications with scores
- Key areas of study
- Awards and recognition

### Contact
- Contact information (email, phone, location, social)
- Contact form
- Download CV button

### Footer
- Social media links
- Copyright information

## 🚀 Deployment

### Deploy to Replit
1. Push code to GitHub
2. Connect GitHub to Replit
3. Deploy from Replit platform

### Deploy to Production
1. Build the project: `npm run build`
2. Start the production server: `npm start`
3. Deploy to your hosting (Vercel, Netlify, etc.)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## ⚡ Performance

- **Optimized Images**: Next.js image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Caching**: Optimized cache headers
- **Dark Mode**: Native support (no theme switching overhead)
- **Bundle Size**: Minimal dependencies for fast loading

## 📝 License

This project is personal portfolio - feel free to adapt it for your own use.

## 💡 Tips

- Customize the `replit.md` file to track your project changes
- Use Tailwind's utility classes for quick styling changes
- Modify animation durations in component files for speed adjustments
- Update project links in `Projects.tsx` to point to your live projects
- Keep the CV PDF updated in `public/`

## 🤝 Support

For issues or questions:
1. Check the `replit.md` documentation
2. Review component files for inline comments
3. Ensure all dependencies are installed: `npm install`
4. Clear build cache: `rm -rf .next`

---

**Last Updated**: December 2025
**Built with**: Next.js 14 + React + TypeScript
