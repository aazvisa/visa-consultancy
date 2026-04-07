# AAZ VISA EXPORT Website

## Overview

Premium travel and visa consultancy website for AAZ VISA EXPORT, owned by Abhishek Ahirwar, based in Tikamgarh, Madhya Pradesh, India.

## Business Details
- **Business**: AAZ VISA EXPORT
- **Owner**: Abhishek Ahirwar
- **Mobile**: +91 8818852109
- **Email**: info.aazvisa@gmail.com
- **Location**: Tikamgarh, Madhya Pradesh, India

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + TailwindCSS + shadcn/ui + framer-motion
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (zod/v4), drizzle-zod
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Features

### Frontend (artifacts/aaz-visa)
- **Hero section**: Auto-changing background images (Paris, Dubai, Canada, etc.) every 4s with crossfade
- **Animated stats counter**: 1000+ Visas, 190+ Countries, 10+ Years, 50000+ Clients
- **Services section**: 8 service cards (Tourist Visa, Visit Visa, Work Permit, Holiday Packages, Ticket Booking, VFS Appointment, Business Visa, Travel Insurance)
- **Countries section**: 50+ countries with flag emojis
- **Application form**: Full form with file uploads (converts to base64), real API integration, receipt download
- **Payment section**: UPI/Card/Net Banking demo UI
- **Testimonials**: 4 fake client testimonials with images
- **About Us**: Professional agency description
- **Contact**: Map + contact form
- **Floating WhatsApp button**: Links to +918818852109
- **AI Chatbot**: Pre-programmed responses about services
- **Admin panel** (route: /admin): Password-protected dashboard to view applications, stats, update statuses

### Backend (artifacts/api-server)
- POST /api/applications — submit visa application
- GET /api/applications — admin: list all applications
- GET /api/applications/:id — admin: get single application
- PATCH /api/applications/:id — admin: update status
- POST /api/admin/login — admin authentication (password: AAZ@2024Admin)
- GET /api/admin/stats — dashboard stats
- POST /api/analytics/visitor — track visitor

### Database Schema (lib/db)
- **applications**: id, fullName, mobile, countryCode, email, visaType, destination, passportPhotoUrl, passportFrontUrl, passportBackUrl, status, applicationNumber, createdAt, updatedAt
- **visitors**: id, date, createdAt

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Admin Access
- URL: /admin
- Password: AAZ@2024Admin

## Design
- Deep navy (#0A1628) background with gold (#D4AF37 / #F5C842) accents
- Glassmorphism cards with backdrop blur
- Gold gradient text for headings
- Framer Motion scroll animations and counter animations
- Fully responsive for mobile and desktop
