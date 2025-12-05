# Prajwal Dhital - Backend Developer Portfolio

A modern, production-ready portfolio website built with Next.js, React, TypeScript, and Tailwind CSS. Features a comprehensive showcase of backend development expertise, project case studies, and contact functionality.

## Overview

This portfolio showcases:
- **Professional Design**: Modern, responsive layout with dark/light mode support
- **Project Showcase**: Detailed case studies of production backend projects
- **Accessibility First**: WCAG AA compliance with keyboard navigation
- **Performance Optimized**: Lighthouse 90+ scores with optimized images and lazy loading
- **Testing Ready**: Jest and React Testing Library setup with CI/CD integration
- **Production Ready**: Docker containerization, GitHub Actions workflows, and Vercel deployment

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS
- **Framer Motion** - Smooth animations
- **Lucide Icons** - Icon library

### Testing & Quality
- **Jest** - Unit testing framework
- **React Testing Library** - Component testing
- **Playwright** - E2E testing (optional)
- **ESLint** - Code linting
- **TypeScript** - Static type checking

### Infrastructure
- **Docker** - Containerization
- **GitHub Actions** - CI/CD
- **Vercel** - Hosting & deployment
- **Node.js 20** - Runtime

## Quick Start

### Prerequisites
- Node.js 20.x or higher
- npm or yarn package manager

### Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/prajwal851851/portfolio.git
cd portfolio

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
\`\`\`

### Development

\`\`\`bash
# Start development server
npm run dev

# Open browser
# Visit http://localhost:3000
\`\`\`

### Build

\`\`\`bash
# Build for production
npm run build

# Start production server
npm start
\`\`\`

### Testing

\`\`\`bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- components/header.test.tsx

# Watch mode
npm test -- --watch
\`\`\`

### Linting & Type Checking

\`\`\`bash
# Run ESLint
npm run lint

# Type check
npm run type-check

# Format code
npm run format
\`\`\`

## Deployment

### Vercel (Recommended)

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
\`\`\`

**Environment Variables for Production:**
- `RESEND_API_KEY` - For email sending (optional, contact form works without it)

### Docker Deployment

\`\`\`bash
# Build image
docker build -f Dockerfile.prod -t portfolio:latest .

# Run container
docker run -p 3000:3000 portfolio:latest
\`\`\`

### Docker Compose (Production)

\`\`\`bash
docker-compose -f docker-compose.prod.yml up -d
\`\`\`

### AWS ECS Deployment

1. **Build and push Docker image:**
\`\`\`bash
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

docker build -f Dockerfile.prod -t portfolio:latest .
docker tag portfolio:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/portfolio:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/portfolio:latest
\`\`\`

2. **Create ECS Task Definition** using the pushed image
3. **Create ECS Service** pointing to the task definition
4. **Configure Load Balancer** for routing traffic

## Updating Content

All personal information is centralized in the source code for easy updates:

### Personal Information
- **File:** Components and page headers
- **Update:** `name`, `email`, `phone`, `location` in respective files

### Projects
- **File:** `app/projects/page.tsx`
- **Update:** Modify the `projects` array with new projects

### Skills
- **File:** `app/skills/page.tsx`
- **Update:** Modify the `skillCategories` array

### About Content
- **File:** `app/about/page.tsx`
- **Update:** Edit the biography and strengths sections

### Resume
- **File:** `public/resume.pdf`
- **Update:** Replace with your latest resume PDF

## Performance Metrics

Target performance benchmarks:
- **Lighthouse Desktop**: 90+ Performance, 95+ Accessibility
- **Lighthouse Mobile**: 80+ Performance, 95+ Accessibility
- **Core Web Vitals**: LCP < 2.5s, FID < 100ms, CLS < 0.1
- **First Contentful Paint**: < 1.8s
- **Time to Interactive**: < 3.5s

## Accessibility

The portfolio meets WCAG AA standards:
- ✓ Semantic HTML structure
- ✓ Color contrast ratios (4.5:1 for text)
- ✓ Keyboard navigation support
- ✓ ARIA labels and roles
- ✓ Skip-to-content link
- ✓ Focus visible indicators
- ✓ Reduced motion support
- ✓ Screen reader friendly

## CI/CD Pipeline

GitHub Actions workflows handle:

1. **Lint & Test** (on every push/PR)
   - ESLint validation
   - TypeScript type checking
   - Jest test suite
   - Coverage reporting

2. **Build & Deploy** (on main branch push)
   - Application build
   - Test execution
   - Vercel deployment
   - Lighthouse performance audit

### Required Secrets for GitHub Actions

Set these in your GitHub repository settings:

\`\`\`
VERCEL_TOKEN - Vercel authentication token
VERCEL_ORG_ID - Vercel organization ID
VERCEL_PROJECT_ID - Vercel project ID
\`\`\`

## Project Structure

\`\`\`
portfolio/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles & design tokens
│   ├── about/
│   │   └── page.tsx            # About page
│   ├── skills/
│   │   └── page.tsx            # Skills page
│   ├── projects/
│   │   ├── page.tsx            # Projects listing
│   │   └── [id]/
│   │       └── page.tsx        # Project detail page
│   ├── contact/
│   │   └── page.tsx            # Contact page
│   └── api/
│       └── contact/
│           └── route.ts        # Contact form API
├── components/
│   ├── header.tsx              # Navigation header
│   ├── footer.tsx              # Footer
│   ├── hero.tsx                # Hero section
│   ├── skill-card.tsx          # Skill display component
│   ├── project-card.tsx        # Project card component
│   ├── contact-form.tsx        # Contact form component
│   ├── theme-toggle.tsx        # Dark/light toggle
│   └── skip-to-content.tsx     # Accessibility skip link
├── __tests__/
│   ├── components/
│   │   ├── header.test.tsx
│   │   └── contact-form.test.tsx
│   └── api/
│       └── contact.test.ts
├── public/
│   ├── resume.pdf              # Resume file
│   └── [assets]
├── .github/
│   └── workflows/
│       ├── lint-and-test.yml   # Lint & test workflow
│       └── build-and-deploy.yml # Build & deploy workflow
├── Dockerfile                  # Development container
├── Dockerfile.prod             # Production container
├── docker-compose.yml          # Development compose
├── docker-compose.prod.yml     # Production compose
├── jest.config.js              # Jest configuration
├── jest.setup.js               # Jest setup
├── next.config.mjs             # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.ts          # Tailwind configuration
├── .env.example                # Environment variables template
└── README.md                   # This file
\`\`\`

## Environment Variables

Create `.env.local` in the root directory:

\`\`\`bash
# Email Service (optional)
RESEND_API_KEY=your_api_key

# Development
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

## Contributing

This is a personal portfolio. For suggestions or improvements, feel free to open an issue or submit a pull request.

## License

This project is personal work. Please don't use the design without permission.

## Contact

- **Email:** prajwaldhital851@gmail.com
- **Phone:** +977-9843361311
- **LinkedIn:** https://www.linkedin.com/in/prajwal-dhital-3b1367271/
- **GitHub:** https://github.com/prajwal851851

---

Built with ❤️ by Prajwal Dhital
\`\`\`

```json file="" isHidden
