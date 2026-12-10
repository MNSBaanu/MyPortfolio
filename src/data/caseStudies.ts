export type CaseStudyContent = {
  slug: string
  problem: string
  features: string[]
  build: string[]
  role?: string
}

export const caseStudies: Record<string, CaseStudyContent> = {
  SmartBee: {
    slug: 'smartbee',
    problem: 'Students juggle modules, deadlines, timetables and attendance across separate apps and notes. SmartBee puts them in one shared workspace on web and mobile.',
    features: [
      'Modules with courses, credits, instructors and schedules',
      'Tasks and deadlines linked to each module',
      'Weekly timetable and a daily view',
      'Attendance tracking per module',
      'Bee AI, a chat assistant that breaks down tasks and helps plan the day',
    ],
    build: [
      'React web app and React Native + Expo mobile app share one Express API and Supabase database',
      'JWT authentication protects the API, and Zod validates incoming data',
    ],
  },
  OpenPlan: {
    slug: 'openplan',
    problem: 'Students and small teams need Gantt charts, critical paths and WBS diagrams for their projects, but the usual tools are paid, heavy or need an account. OpenPlan does it free in the browser.',
    features: [
      'Task outline with FS, SS, FF and SF links, lag, milestones and deadlines, and a draggable Gantt chart',
      'Critical path and slack on every task, with custom working weeks, hours, holidays and currency',
      'Network diagram, WBS chart and team chart, exported as PNG or SVG',
      'Resources, workload levelling, baselines, earned value, costs and 11 ready-made reports',
      'Import and export Excel, CSV and Microsoft Project XML, calendar export (.ics) and paged PDF printing',
    ],
    build: [
      'Runs entirely in the browser with React, TypeScript and Vite; project data stays on the user’s computer',
      'App state is managed with Zustand',
      'Optional live editing uses Yjs and is end-to-end encrypted, with names, colours and comments',
      'Works offline after the first visit',
    ],
  },
  HealthTrack: {
    slug: 'healthtrack',
    problem: 'Clients, trainers and gym admins usually track workouts, meals, plans and appointments in different places. HealthTrack gives each role its own view of one shared journal.',
    features: [
      'Clients log workouts, meals and weight, track BMI and progress charts, and follow assigned plans',
      'Clients book consultations and export their data as PDF or CSV',
      'Trainers build workout and diet plans and manage appointments',
      'Admins manage users, assign trainers, send broadcasts and review reports and audit logs',
    ],
    build: [
      'ASP.NET Core 8 MVC with Entity Framework Core and PostgreSQL',
      'ASP.NET Core Identity with two-factor sign-in',
      'Progress charts with Chart.js',
      'Runs in Docker, deployed on Render with a Neon PostgreSQL database',
    ],
    role: 'Team project. I built the Client and Admin modules; my teammate Irfa built the Trainer module.',
  },
  Inside: {
    slug: 'inside',
    problem: 'Finding and hiring an interior designer usually means scattered portfolios, chats and payments. Inside takes clients and designers from inspiration to a finished project in one workflow.',
    features: [
      'Search and filter designer portfolios by style, room type and budget',
      'Moodboards that turn into editable project briefs, with an optional Gemini brief assistant',
      'Designer matching with fit scores and explainable recommendations',
      'Hiring through open requests, direct invites, proposals and side-by-side comparison',
      'Staged project workspace (Proposal, Concept, Design, Revision, Completion) with files, tasks, history and reviews',
      'Milestone payments through Stripe test-mode checkout, plus a shop, verification, moderation and admin analytics',
    ],
    build: [
      'Next.js web app, React Native mobile app and a NestJS API on PostgreSQL',
      'Live chat with Socket.IO, transactional email with Resend and media uploads to Cloudinary',
      'GitHub Actions runs typecheck, lint, tests and build; the web app deploys to Vercel and the API to Render with Neon PostgreSQL',
      'Nightly database backups with pg_dump through a GitHub Actions workflow',
    ],
  },
  'API Playground': {
    slug: 'api-playground',
    problem: 'Testing an API usually means installing Postman or signing in to a cloud tool. API Playground runs fully in the browser with no backend or account.',
    features: [
      'Request editor for GET, POST, PUT, PATCH and DELETE with custom headers and a JSON body formatter',
      'Response viewer with status, time, size, pretty-printed body and headers',
      'Collections with drag-and-drop, and environments with {{VAR}} variables previewed inline',
      'Request chaining by extracting values from responses, and a collection runner',
      'Per-request history with a side-by-side JSON diff of any two runs',
    ],
    build: [
      'React, strict TypeScript, TanStack Start and Tailwind CSS v4',
      'All collections, environments and history are stored in the browser’s local storage',
      'History is capped at 50 runs per request, and the JSON diff is LCS-based',
    ],
  },
  TransitLK: {
    slug: 'transitlk',
    problem: 'Sri Lankan public transport depots plan routes, timetables and fleets largely by hand. TransitLK brings route planning, scheduling and fleet management into one system.',
    features: [
      'Route planning with Google Maps',
      'Daily timetables with conflict detection and a depot approval workflow',
      'Bus and driver management with CSV bulk import',
      'Maintenance and fuel logs',
      'Analytics with PDF export',
    ],
    build: [
      'MERN stack: React, Node.js, Express and MongoDB',
      'JWT authentication with role-based access across six roles, from super administrator to driver',
      'Built as an academic project',
    ],
  },
  GadgetHub: {
    slug: 'gadgethub',
    problem: 'An online gadget shop that sources from several distributors needs to compare their prices and stock and route each order to the right one.',
    features: [
      'Price comparison across three distributor APIs',
      'Storefront with server-side search, a cart synced across devices, a wishlist and checkout',
      'Order tracking, delivery estimates and customer order cancellation',
      'Admin dashboard for orders, products, customers, enquiries and quotations, with distributor health',
      'Distributor portal where each distributor manages its own orders, prices and stock',
    ],
    build: [
      'ASP.NET Web API and ASP.NET Razor with C#',
      'SQL Server with Entity Framework',
      'Quotation-based order processing, with optional manual distributor selection by the admin',
      'Built as an academic project',
    ],
  },
  'FitZone Fitness Center': {
    slug: 'fitzone',
    problem: 'A fitness center needs a public website for its classes and memberships, plus tools for staff to handle members and appointments.',
    features: [
      'Public site with services, classes, trainers, membership plans, blog and contact',
      'Member registration and login with customer, staff and admin dashboards',
      'Membership pricing tiers',
      'Staff tools for appointments, inquiries, membership tracking and trainer management',
    ],
    build: [
      'React with Vite and React Router',
      'Custom CSS with scroll animations and scroll-restoring navigation',
      'Role-based dashboards for customers, staff and admins',
    ],
  },
}

export const caseStudyPath = (title: string) => {
  const study = caseStudies[title]
  return study ? `/projects/${study.slug}` : undefined
}
