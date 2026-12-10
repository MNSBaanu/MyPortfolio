export const hiring = {
  status: 'Open to roles' as 'Open to roles' | 'Open to the right role' | 'Not looking',
  notice: '1 month notice',
  roles: 'Full-stack roles',
  workMode: 'Flexible',
  workModeNote: 'On-site, hybrid or remote',
}

export const personalInfo = {
  name: 'MNSBaanu',
  fullName: 'Sahla Baanu',
  website: 'https://mnsbaanu.vercel.app',
  cvFile: '/assets/cv/MNSBaanu_CV.pdf',
  title: 'Junior Software Engineer | Full-Stack Developer',
  description: 'Junior Software Engineer building web, desktop and mobile applications with .NET, React, Next.js and React Native. Based in Kandy, Sri Lanka.',
  cvSummary: 'Software engineer building web, desktop and mobile applications since 2023, now a Junior Software Engineer working with .NET, React, Next.js, React Native and AWS. Promoted from intern in 7 months, contributing across frontend, backend and API integration. Detail-oriented problem solver who picks up new technologies quickly. Open to roles in Kandy or remote.',
  profileImage: '/assets/brand/profile.webp',
  email: 'sbaanukghsbio21@gmail.com',
  phone: '+94 76 245 5654',
  location: 'Kandy, Sri Lanka',
  availability: `${hiring.status}: ${hiring.roles.toLowerCase()}, ${hiring.notice}, flexible on work mode (${hiring.workModeNote.toLowerCase()})`,
  social: {
    github: 'https://github.com/MNSBaanu',
    linkedin: 'https://www.linkedin.com/in/mns-baanu',
  },
}

export const about = {
  description1: "I build things that Work & Look Good doing it. From database to UI, I care about every Layer of the Stack and every Pixel of the Interface.",
  description2: "Challenges don't slow me down, they sharpen my Focus. I'm Driven by the belief that great Software isn't just Functional. it's Thoughtful, fast, and Built to Last.",
  description3: "Currently pursuing my BEng in Software Engineering while working as a Junior Software Engineer - turning classroom theory into real production code, one commit at a time.",
  identityTags: [
    'Junior Software Engineer',
    'Full-Stack Developer',
    'AI Enthusiast',
    'UI / UX Focused',
  ],
}

export const brief = {
  pitch: 'I turn ideas into working software, from the interface to the database.',
  summary: 'Junior Software Engineer building production web and mobile applications with .NET, Next.js and React Native at a US software company. I deliver features across frontend, backend and API integration, alongside a BEng in Software Engineering. Based in Kandy and open to on-site or remote roles.',
  promotion: 'Promoted from intern to Junior Software Engineer in 7 months.',
  workSummary: 'Deliver frontend and backend features for web and mobile applications, integrate APIs, and test changes before release. Contribute UI/UX improvements across a company stack that includes .NET, Next.js, React Native, AWS and Electron.',
  independentSummary: 'Build personal and academic applications from UI and data modeling through APIs and deployment. Projects include an offline café POS, a campus platform for web and mobile, a donation community built with a team, and an AI shopping agent.',
  stack: [
    { label: 'At work', items: ['C#', '.NET', 'Next.js', 'React Native', 'AWS', 'Electron'] },
    { label: 'Web', items: ['TypeScript', 'React', 'Node.js', 'Express', 'Tailwind CSS'] },
    { label: 'Data', items: ['SQL Server', 'MongoDB', 'MySQL', 'Supabase', 'Firebase', 'SQLite'] },
  ],
  projectSummaries: [
    {
      title: 'SmartBee',
      hook: 'A shared workspace for student modules, attendance and daily planning on web and mobile.',
      highlights: [
        'React and React Native + Expo clients use one Express API and Supabase database',
        'JWT authentication and Zod validation protect API access and incoming data',
      ],
    },
    {
      title: 'OpenPlan',
      hook: 'A free, in-browser project planner that turns a task list into a full plan with no account or install.',
      highlights: [
        'Draggable Gantt chart with dependencies, critical path, resources, baselines, earned value and 11 built-in reports',
        'Works offline, imports and exports Excel, CSV and Microsoft Project XML, with optional end-to-end encrypted live editing',
      ],
    },
    {
      title: 'HealthTrack',
      hook: 'A health and fitness journal with separate views for clients, trainers and admins.',
      highlights: [
        'Clients log workouts, meals and weight and follow plans; trainers build plans and manage appointments',
        'ASP.NET Core 8 MVC and PostgreSQL with Identity two-factor sign-in, PDF and CSV export, running in Docker',
      ],
    },
    {
      title: 'Inside',
      hook: 'An interior design marketplace that takes clients and designers from moodboard to finished project.',
      highlights: [
        'Moodboards become editable briefs; hiring runs through requests, invites and proposals',
        'Staged project workspaces with files, tasks, live chat, reviews and Stripe milestone payments, on web and mobile',
      ],
    },
  ],
}

export const featuredProjectTitles = ['SmartBee', 'OpenPlan', 'HealthTrack', 'Inside', 'API Playground', 'TransitLK', 'GadgetHub', 'FitZone Fitness Center']

export const skillCategories = [
  {
    category: 'Languages',
    skills: [
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg' },
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-plain.svg' },
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-plain.svg' },
      { name: 'C#', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-plain.svg' },
      { name: 'R', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg' },
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg' },
    ]
  },
  {
    category: 'Frameworks & Libraries',
    skills: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'React Native', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-line.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg' },
      { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-wordmark.svg' },
      { name: '.NET', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg' },
      { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
    ]
  },
  {
    category: 'Cloud & Services',
    skills: [
      { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
    ]
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
    ]
  },
  {
    category: 'Tools & IDEs',
    skills: [
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original-wordmark.svg' },
      { name: 'Visual Studio', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg' },
      { name: 'Android Studio', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg' },
      { name: 'IntelliJ IDEA', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg' },
      { name: 'Dev-C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      { name: 'XAMPP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg' },
      { name: 'SSMS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg' },
      { name: 'RStudio', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rstudio/rstudio-original.svg' },
    ]
  },
]

// Technical skills only (for CV)
export const skills = [
  ...skillCategories[0].skills,
  ...skillCategories[1].skills,
  ...skillCategories[2].skills,
  ...skillCategories[3].skills,
]

export const education = [
  {
    title: 'BEng (Hons) in Software Engineering',
    institution: 'ESU Kandy (Affiliated with London Metropolitan University, UK)',
    period: 'Mar 2026 - Present',
    description: 'Pursuing Bachelor of Engineering (Honours) in Software Engineering',
  },
  {
    title: 'HD in Computing & Software Engineering - Distinction',
    institution: 'ICBT Kandy (Affiliated with Cardiff Metropolitan University, UK)',
    period: 'May 2024 - Oct 2025',
    description: 'Specialized in full-stack development and software engineering principles',
  },
  {
    title: 'Certificate of Efficiency as a Pharmacist',
    institution: 'PharmAdya (Awarded by Sri Lanka Medical Council)',
    period: 'Nov 2023 - Present',
    description: 'Comprehensive training in pharmacy operations and patient care',
  },
  {
    title: 'G.C.E. Advanced Level - Biological Science',
    institution: 'Kandy Girls\' High School',
    period: '2019 - 2023',
    description: 'Completed Advanced Level studies in the Biological Science stream: Physics, Chemistry and Biology',
  },
  {
    title: 'G.C.E. Ordinary Level',
    institution: 'Viharamahadevi Girls\' College Kandy',
    period: 'Grade 6 - 11',
    description: 'Completed Ordinary Level studies',
  },
]

export const experience = [
  {
    title: 'Junior Software Engineer',
    company: 'Vision Designing - Sarasota, Florida, US',
    period: 'Jul 2026 - Present',
    type: 'Full-time (Onsite)',
    description: 'Building and maintaining web and mobile applications as part of the engineering team. Owning frontend and backend feature delivery, API integration, and testing. Contributing to UI/UX improvements and shipping production-ready software across the company stack.',
    tech: ['.NET', 'C#', 'React Native', 'Next.js', 'AWS', 'Electron'],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Vision Designing - Sarasota, Florida, US',
    period: 'Dec 2025 - Jun 2026',
    type: 'Full-time (Onsite)',
    description: 'Contributed to ongoing web and mobile application projects under senior developer guidance. Assisted with frontend and backend development tasks, supporting API integration and testing processes. Actively participated in UI/UX improvements while gaining hands-on experience with production-level development workflows and industry best practices.',
    tech: ['.NET', 'C#', 'React Native', 'Next.js', 'AWS', 'Electron'],
  },
  {
    title: 'Independent Software Developer',
    company: 'Self-employed',
    period: '2023 - Present',
    type: 'Part-time',
    description: 'Designing and building academic and personal projects end to end across web, desktop and mobile, from planning and UI to APIs, databases and deployment. Over 20 projects so far, including a café POS, a real-time donation platform and an AI shopping agent, with several live in production.',
    tech: ['React', 'Next.js', 'Node.js', 'C#', 'Java', 'PHP', 'MongoDB'],
  },
  {
    title: 'Committee Member',
    company: 'ICBT Student Council, ICBT Kandy',
    period: 'Mar 2025 - Jul 2025',
    type: 'Part-time',
    description: 'Active committee member contributing to student council initiatives and activities.',
  },
  {
    title: 'Secretary & Event Coordinator',
    company: 'Dream 360 Exhibition, ICBT Kandy',
    period: 'Jan 2025 - Feb 2025',
    type: 'Part-time',
    description: 'Conducted educational & entertainment events, managing event coordination and administrative responsibilities.',
  },
  {
    title: 'Student Instructor',
    company: 'Jeewithayata Physics',
    period: 'Feb 2024 - Dec 2024',
    type: 'Part-time',
    description: 'Translated Physics resources from Sinhala to Tamil, conducted paper marking, and provided student support.',
  },
  {
    title: 'Translator',
    company: 'Achiever Academy',
    period: 'Dec 2023 - Feb 2024',
    type: 'Part-time',
    description: 'Translated Chemistry resources from Sinhala to Tamil.',
  },
]

export const certifications = [
  {
    title: 'Learn Vibe Coding: Building Apps',
    issuer: 'LinkedIn',
    date: 'Feb 2026',
    link: '#',
  },
  {
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft',
    date: 'Feb 2026',
    link: '#',
  },
  {
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman',
    date: 'Jan 2026',
    link: '#',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'Feb 2025',
    link: 'https://www.freecodecamp.org/certification/mnsbaanu/responsive-web-design',
  },
  {
    title: 'AI/ML Engineer 02',
    issuer: 'SLIIT',
    date: 'Dec 2024',
    link: '#',
  },
  {
    title: 'C++ for Beginners',
    issuer: 'Udemy',
    date: 'Jul 2024',
    link: 'https://www.udemy.com/certificate/UC-f5911474-d39e-44ac-a6a1-3183db8edddf/',
  },
  {
    title: 'AI/ML Engineer 01',
    issuer: 'SLIIT',
    date: 'Oct 2023',
    link: '#',
  },
  {
    title: 'Web Design For Beginners',
    issuer: 'University of Moratuwa',
    date: 'Oct 2023',
    link: '#',
  },
  {
    title: 'Data Science Math Skills',
    issuer: 'Duke University (Coursera)',
    date: 'Jul 2023',
    link: 'https://www.coursera.org/account/accomplishments/verify/C2AXAUBZWTB2',
  },
  {
    title: 'Programming In Python',
    issuer: 'University of Moratuwa',
    date: 'Feb 2023',
    link: '#',
  },
]

type ProjectContext = {
  status?: 'In development' | 'Completed' | 'Live'
  collaboration?: 'Solo project' | 'Team project' | 'Collaborative project'
  contribution?: string
  liveNote?: string
}

// Only record confirmed context; dates and demo URLs do not imply completion.
export const projectContext: Record<string, ProjectContext> = {
  'AromaCafe POS': { collaboration: 'Solo project' },
  SmartBee: { collaboration: 'Solo project' },
  'Kapruka ASA': { collaboration: 'Solo project' },
  LocalGro: { status: 'In development' },
  ShareLanka: {
    status: 'Completed',
    collaboration: 'Team project',
    contribution: 'Contributed across frontend and backend development.',
  },
  HushLines: { collaboration: 'Collaborative project' },
  HealthTrack: { collaboration: 'Team project', contribution: 'Built the Client and Admin modules; a teammate built the Trainer module.', liveNote: 'Demo may take a minute to wake up' },
}

export const projects = [
  {
    title: 'OpenPlan',
    description: 'A free project planner that runs entirely in the browser, with no account, install or licence. Plan tasks with dependencies, lag, milestones and deadlines on a draggable Gantt chart, see the critical path and slack, and manage resources, workload levelling, baselines, earned value and budgets with 11 built-in reports. Draws network, WBS and team diagrams, imports and exports Excel, CSV and Microsoft Project XML, works offline, and supports optional end-to-end encrypted live editing.',
    tech: ['React', 'TypeScript', 'Vite', 'Zustand', 'Yjs'],
    period: 'Sep 2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/open-plan.webp',
    ],
    liveUrl: 'https://openplan-xi.vercel.app',
    githubUrl: 'https://github.com/MNSBaanu/OpenPlan',
  },
  {
    title: 'HealthTrack',
    description: 'A health and fitness journal for clients, trainers and admins, built with ASP.NET Core 8 MVC and PostgreSQL. Clients log workouts, meals and weight, track BMI and progress charts, follow assigned plans, book consultations and export their data as PDF or CSV. Trainers build workout and diet plans and manage appointments, while admins manage users, assign trainers, send broadcasts and review reports and audit logs. Uses ASP.NET Core Identity with two-factor authentication and runs in Docker.',
    tech: ['ASP.NET Core', 'C#', 'PostgreSQL', 'Entity Framework Core', 'Chart.js', 'Docker'],
    period: 'Sep 2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/health-track.webp',
    ],
    liveUrl: 'https://healthtrack-mw4l.onrender.com',
    githubUrl: 'https://github.com/MNSBaanu/HealthTrack',
  },
  {
    title: 'API Playground',
    description: 'A fully client-side API testing playground, a lightweight in-browser alternative to Postman with no backend or account. Send GET, POST, PUT, PATCH and DELETE requests with custom headers and JSON bodies, organise saved requests into collections, define environments with {{VAR}} variables, chain requests by extracting values from responses, run whole collections, and compare past responses side by side with a JSON diff.',
    tech: ['React', 'TypeScript', 'TanStack Start', 'Tailwind CSS'],
    period: 'Jul 2026 – Sep 2026',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/api-playground.webp',
    ],
    liveUrl: 'https://apiplay.lovable.app',
    githubUrl: 'https://github.com/MNSBaanu/API_Playground',
  },
  {
    title: 'Inside',
    description: 'An interior design marketplace that connects clients and designers in one workflow. Clients browse designer portfolios, build moodboards that turn into editable briefs with an optional Gemini brief assistant, and hire designers through requests, invites and proposals. Projects move through staged workspaces from proposal to completion with files, tasks, live chat and reviews, and milestones are paid through Stripe test-mode checkout. Includes a shop, verification, moderation and admin analytics, with web and mobile apps.',
    tech: ['Next.js', 'React Native', 'NestJS', 'PostgreSQL', 'Stripe', 'Cloudinary'],
    period: 'May 2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/inside.webp',
    ],
    liveUrl: 'https://www.insidesign.me',
    githubUrl: 'https://github.com/MNSBaanu/Inside',
  },
  {
    title: 'AromaCafe POS',
    description: 'A desktop Point of Sale application built for café operations with Electron, React, Vite, and SQLite. It runs fully offline with no server dependency, featuring a product catalog with stock management, cart and checkout with automatic change calculation, and sales history with itemized receipts. Styled with Tailwind CSS and packaged as a standalone desktop build.',
    tech: ['Electron', 'React', 'Vite', 'SQLite', 'Tailwind CSS'],
    period: 'Mar 2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/aroma-cafe.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/AromaCafe_POS',
  },
  {
    title: 'LocalGro',
    description: 'A role-based supply chain and warehouse management frontend for Sri Lanka\'s fresh produce industry. Built with React 19, Vite, and Tailwind CSS, it includes a landing page, demo login for Admin, Warehouse Manager, Delivery, Finance, and Customer roles, inventory CRUD with search and low-stock filters, and order and delivery flows. Built frontend-first with mock data, with backend and database integration next on the roadmap.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'React Router'],
    period: 'Feb 2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/local-gro.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/LocalGro',
  },
  {
    title: 'SmartBee',
    description: 'An open-source campus life management platform for students, bringing module tracking, attendance monitoring, a daily planner, and an AI-powered virtual assistant together in one place. Cross-platform with a React web app, React Native + Expo mobile app, and a Node.js/Express API with JWT and Zod, using Supabase (PostgreSQL) for data persistence.',
    tech: ['React', 'React Native', 'Expo', 'Node.js', 'Express', 'Supabase'],
    period: 'Jan 2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/smart-bee.webp',
    ],
    liveUrl: 'https://smartbee-assist.vercel.app',
    githubUrl: 'https://github.com/MNSBaanu/SmartBee',
  },
  {
    title: '5Min Forecast',
    description: 'A sales CRM and monthly forecasting tool for small teams. Sales reps keep deals current on a pipeline board while managers get clear forecast and team performance views in minutes instead of spreadsheets. Includes contacts management, CSV import, role-based Sales Rep and Sales Manager views, and Supabase auth with row-level security.',
    tech: ['React', 'TypeScript', 'TanStack Start', 'Supabase', 'Tailwind CSS'],
    period: '2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/5-min-forecast.webp',
    ],
    liveUrl: 'https://fiveminforecast.lovable.app',
    githubUrl: 'https://github.com/MNSBaanu/5Min_Forecast',
  },
  {
    title: 'ලක් Seva (LakSeva)',
    description: 'A community-driven local service marketplace for Sri Lanka that connects people with trusted local providers - electricians, tutors, caterers, photographers, tailors, and more. Features search by category or location, provider profiles, ratings and reviews, and multi-language support in Sinhala, Tamil, and English.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Netlify'],
    period: '2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/lak-seva.webp',
    ],
    liveUrl: 'https://lakseva.netlify.app',
    githubUrl: 'https://github.com/MNSBaanu/LakSeva',
  },
  {
    title: 'Talk With EMO',
    description: 'An emotional intelligence web experience where you talk to the emotion you\'re feeling - not about it. Built around five core emotions inspired by Pixar\'s Inside Out, each with its own personality and conversational style. Features cinematic parallax scrolling with GSAP and Lenis, immersive character sections, in-browser chat, and a short emotion quiz.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP'],
    period: '2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/talk-with-emo.webp',
    ],
    liveUrl: 'https://talk-with-emo.vercel.app',
    githubUrl: 'https://github.com/MNSBaanu/TalkWith_EMO',
  },
  {
    title: 'Gather',
    description: 'A real-time media collection platform that lets event attendees upload photos and videos via a unique link or QR code - organized, moderated, and ready to share. Hosts manage upload permissions and content visibility, while attendees can like, comment, and react. Includes a live slideshow mode for event screens and private gallery sharing.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Cloudinary'],
    period: '2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/gather.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/Gather',
  },
  {
    title: 'FitZone Fitness Center',
    description: 'A fitness center web application built with React 19, Vite, and React Router that lets users explore classes, connect with trainers, register for memberships, and manage sessions online. Includes dedicated dashboards for customers, staff, and admins with role-based access, plus public pages for services, trainers, membership plans, blog, and contact. Deployed to GitHub Pages via GitHub Actions.',
    tech: ['React', 'Vite', 'React Router', 'CSS3', 'JavaScript'],
    period: 'Mar 2025 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/fit-zone.webp',
    ],
    liveUrl: 'https://mnsbaanu.github.io/FitZone/',
    githubUrl: 'https://github.com/MNSBaanu/FitZone',
  },
  {
    title: 'Smart Restaurant Experience',
    description: 'A role-aware React application designed to improve the restaurant experience for customers, owners, staff, and admins. Features an interactive menu with category filtering, food detail pages with pricing and quantity controls, a shopping cart with localStorage persistence, and an order form with branch and delivery options. Built with a mobile-first responsive UI focused on decision-making and operational efficiency.',
    tech: ['React', 'React Router', 'React Context', 'CSS3', 'JavaScript'],
    period: 'Feb 2025 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/restaurant.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/Savoria',
  },
  {
    title: 'WeatherApp',
    description: 'A PHP weather application built as part of a Laravel PHP Fundamentals mini-course, with both a CLI version and a responsive web interface. Uses the OpenWeatherMap API to fetch real-time temperature, description, humidity, and city info, includes a demo mode that works without an API key, and applies core PHP and OOP concepts.',
    tech: ['PHP', 'OOP', 'HTML5', 'CSS3', 'OpenWeatherMap API'],
    period: 'Jan – Feb 2026',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/weather-app.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/WeatherApp',
  },
  {
    title: 'Kapruka ASA',
    description: 'An AI shopping agent built for the Kapruka Agent Challenge 2026 - a conversational commerce experience on Sri Lanka\'s largest e-commerce platform. Helps customers discover products, check delivery, and complete guest checkout through natural conversation using the public Kapruka MCP with live products, delivery quotes, and checkout.',
    tech: ['AI Agents', 'MCP', 'Conversational UI', 'E-commerce'],
    period: '2026',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/kapruka-asa.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/Kapruka_ASA',
  },
  {
    title: 'HushLines',
    description: 'A literary-focused web platform for short stories, poems, fragments, and personal journaling, designed with a dreamy reader view. Blends fantasy storytelling with an intimate journal aesthetic, including light and dark themes, date-tracked journaling, and a margin annotation system. Built with Next.js in collaboration.',
    tech: ['Next.js', 'React', 'CSS Modules'],
    period: '2026 – Present',
    academic: false,
    badge: 'Personal',
    images: [
      '/assets/projects/hush-lines.webp',
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'TransitLK',
    description: 'A Smart Route Management and Scheduling System for Sri Lankan public transport depots. Supports route planning with Google Maps, daily timetables with conflict detection, fleet and driver management with CSV import, maintenance and fuel logging, analytics with PDF export, and role-based schedule approvals across six user roles. Built as a MERN-stack academic project.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Google Maps', 'JWT'],
    period: '2026 – Present',
    academic: true,
    images: [
      '/assets/projects/transit-lk.webp',
    ],
    liveUrl: 'https://transit-lk-one.vercel.app',
    githubUrl: 'https://github.com/MNSBaanu/TransitLK',
  },
  {
    title: 'SmartMed',
    description: 'A Windows Forms desktop pharmacy management system built with C# and .NET Framework 4.8, backed by SQL Server. Supports Admin workflows for inventory, customers, order fulfilment, reporting, and dashboards, plus Customer flows for medicine search, ordering, order tracking, and profile management with secure password hashing.',
    tech: ['C#', '.NET Framework', 'Windows Forms', 'SQL Server'],
    period: '2026 – Present',
    academic: true,
    images: [
      '/assets/projects/smart-med.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/SmartMed',
  },
  {
    title: 'EchoSphere',
    description: 'An intelligent agent simulation implementing perception, reasoning, action, and learning in a dynamic multi-agent environment. The autonomous agent operates through a sense–think–act–learn cycle driven by internal state, a finite state machine, and persistent memory, with multimodal perception, emotional intelligence, pathfinding, and inter-agent communication.',
    tech: ['JavaScript', 'Vite', 'Agent Simulation', 'FSM'],
    period: '2026 – Present',
    academic: true,
    images: [
      '/assets/projects/echo-sphere.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/EchoSphere',
  },
  {
    title: 'ShareLanka',
    description: 'HD final group project: a community platform for donating and requesting items across Sri Lanka. Users browse and filter by category and location, chat in real time, leave reviews, manage wishlists, and report content. Admins handle moderation with bans, suspensions, and appeals. Auth via Firebase (Google OAuth and email/password); media via Cloudinary.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'Socket.io', 'Cloudinary', 'Tailwind CSS'],
    period: 'Jul – Oct 2025',
    academic: true,
    images: [
      '/assets/projects/share-lanka.webp',
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'GadgetHub',
    description: 'A SOA-based online gadget store that connects with multiple distributors to fulfill orders efficiently. Handles quotation requests, price comparison across ElectroCom, TechWorld, and GadgetCentral, and automatic ordering with the best distributor. Built with ASP.NET Core Web APIs (.NET 8), SQL Server, Entity Framework Core, and a Razor Pages client.',
    tech: ['C#', 'ASP.NET Web API', 'ASP.NET Razor', 'SQL Server', 'Entity Framework'],
    period: 'Aug – Oct 2025',
    academic: true,
    images: [
      '/assets/projects/gadget-hub.webp',
    ],
    liveUrl: 'https://gadgethub.runasp.net',
    githubUrl: 'https://github.com/MNSBaanu/GadgetHub',
  },
  {
    title: 'GreenLife',
    description: 'An interactive wellness management web app for GreenLife Wellness Center in Colombo. Built with PHP, MySQL, HTML5, CSS3, and JavaScript, it supports Client, Therapist, and Admin roles with dedicated dashboards for appointment booking, session scheduling, resource management, and client–therapist communication.',
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    period: 'May – Jul 2025',
    academic: true,
    images: [
      '/assets/projects/green-life.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/GreenLife',
  },
  {
    title: 'LuxeVista',
    description: 'A native Android app for LuxeVista Resort that lets guests browse and book rooms, reserve spa and dining services, explore local attractions, and manage their stay. Powered by Firebase (Auth, Firestore, Realtime Database, Storage) with Cloudinary for images, plus an admin side for rooms, bookings, guests, analytics, and reporting.',
    tech: ['Java', 'Android Studio', 'Firebase', 'Cloudinary'],
    period: 'May – Jul 2025',
    academic: true,
    images: [
      '/assets/projects/luxe-vista.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/LuxeVista',
  },
  {
    title: 'OrchiFlora',
    description: 'A temperature analysis system to help orchid planters find optimal growth conditions based on day–night fluctuation. Includes a C++ console app for structured programming practice and a web app with HTML, CSS, and JavaScript featuring data entry, fluctuation analysis, suitability checks, Celsius–Fahrenheit conversion, localStorage, and CSV export.',
    tech: ['C++', 'HTML', 'CSS', 'JavaScript'],
    period: 'Jul – Aug 2024',
    academic: true,
    images: [
      '/assets/projects/orchiflora.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/OrchiFlora',
  },
  {
    title: 'The Pawsshop',
    description: 'A Java Swing desktop pet supply management system with role-based access for cashiers and managers. Supports inventory viewing and updates, category search and filtering, shopping cart checkout with reports, and manager-only cashier account creation. Uses flat-file storage so it runs without a database setup.',
    tech: ['Java', 'Java Swing', 'OOP', 'File I/O'],
    period: 'Sep – Dec 2024',
    academic: true,
    images: [
      '/assets/projects/pawsshop.webp',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/MNSBaanu/PawsShop',
  },
]
