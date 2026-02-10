# Student Bees

## Overview
Mobile-first landing website connecting seniors and families with vetted college students for everyday tasks (yardwork, housekeeping, tech help, errands, etc.).

## Current State
Fully functional landing site with lead capture, Stripe payments, admin dashboard, and multi-task bundle selection. Uses tabbed navigation layout (not scrolling) with 7 section tabs above the hero.

## Project Architecture
- **Frontend**: React + Vite + TailwindCSS + shadcn/ui
- **Backend**: Express.js with session-based auth
- **Database**: PostgreSQL via Drizzle ORM
- **Payments**: Stripe Checkout Sessions

### Routes
- `/` - Main landing page
- `/for-seniors` - Seniors-focused landing
- `/for-families` - Families-focused landing
- `/payment-success` - Post-payment verification page
- `/admin` - Password-protected admin dashboard

### Key Files
- `shared/schema.ts` - Database schema (help_requests with taskCategories array, student_applications, payments)
- `server/routes.ts` - API routes with session auth for admin
- `server/storage.ts` - Storage interface and database implementation
- `server/stripeClient.ts` - Stripe client utilities
- `server/index.ts` - Server entry with Stripe webhook setup
- `client/src/App.tsx` - Router and layout (SectionTabsProvider wraps Layout)
- `client/src/components/SectionTabs.tsx` - Tabbed navigation system with 7 tabs (How It Works, What We Offer, Trust & Safety, What People Are Saying, FAQ, About, Join Us) and shared context
- `client/src/components/GetStartedDialog.tsx` - Dialog with Request Service + Payment forms, opened by "Get Started" buttons
- `client/src/pages/Admin.tsx` - Admin dashboard with session check on load
- `client/src/components/` - All UI components

### Design
- Bee-themed warm amber/gold color palette
- Senior-friendly large typography (font-serif headings)
- Mobile-first responsive design
- Tabbed section layout: Navbar at top, then sticky tab bar with 7 sections, then hero, then tab content
- "Get Started" button opens a dialog overlay with Request Service and Payment forms
- "Join Us" tab (formerly Contact) shows only the Become a Bee form
- ServiceAreaSection is nested inside the "What We Offer" tab

## User Preferences
- Admin page must be password-protected with server-side session verification
- Payment section uses Stripe Checkout Sessions (post-consultation model)
- Three dedicated audience routes reusing components with different copy
- No "help" language in user-facing CTAs, buttons, tabs, headings (brand tagline, service names, testimonials, FAQ answers are exceptions)
- Task bundles encouraged: multi-task selection with bundle messaging in request form
- SEO structured data (JSON-LD LocalBusiness) and meta tags included
