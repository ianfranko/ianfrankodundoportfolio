/* ------------------------------------------------------------------ */
/*  Portfolio content — single source of truth                         */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Ian Frank Odundo",
  firstName: "Ian",
  roles: [
    "Digital Marketing Manager",
    "Full-Stack Developer",
    "Product Designer",
    "AI Product Builder",
  ],
  location: "Nairobi, Kenya",
  email: "ianodundo12@gmail.com",
  phone: "+254 112 914 064",
  tagline:
    "I build growth systems where marketing, code, and AI meet — turning ideas into products that move real numbers.",
  summary:
    "Digital Marketing Manager with a proven ability to build growth systems that drive measurable business results. I combine strategic marketing, software development, AI, and UX design to create scalable solutions that improve lead generation, sales performance, and customer acquisition. Currently leading Digital Marketing at House of Maji while founding WinWil, where I'm building Sauti — an AI sales-coaching platform now in live pilot.",
  socials: {
    linkedin: "https://www.linkedin.com/in/ianodundo",
    github: "https://github.com/ianodundo",
    tiktok: "https://www.tiktok.com/@ianodundo",
    instagram: "https://www.instagram.com/ianodundo",
  },
  handle: "@ianodundo",
};

export const metrics = [
  { value: "35M+", prefix: "KES ", label: "Revenue analysed across 531 invoices", accent: "cyan" },
  { value: "130+", suffix: "/mo", label: "Short-form videos shipped monthly", accent: "violet" },
  { value: "75", suffix: "%", label: "Sales increase driven at The Hog House", accent: "emerald" },
  { value: "40+", label: "Institutions in schools-outreach pipeline", accent: "blue" },
] as const;

export const pillars = [
  {
    key: "Builder",
    title: "Builder",
    body: "I ship production software end-to-end — React/Next.js front ends on FastAPI, PostgreSQL, and Redis back ends, with AI woven in where it earns its place.",
    icon: "code",
  },
  {
    key: "Grind",
    title: "Grind",
    body: "Growth is a system, not a spark. I run multi-account content engines, attribution pipelines, and paid-media strategy that compound month over month.",
    icon: "trending",
  },
  {
    key: "Explorer",
    title: "Explorer",
    body: "Cars, gadgets, emerging tech, and travel keep me curious. That curiosity is why I reach for new tools — Claude, Whisper, Cursor — before they're obvious.",
    icon: "compass",
  },
] as const;

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Digital Marketing Manager",
    company: "House of Maji",
    location: "Onsite · Nairobi, Kenya",
    period: "Nov 2025 — Present",
    current: true,
    points: [
      "Lead end-to-end digital marketing across paid, organic, and content, generating and nurturing leads for water treatment and purification.",
      "Designed and built an AI-powered lead-tracking system that captures, qualifies, and optimises inbound inquiries from first touch through installation and after-sales.",
      "Built a sales call-review system (Whisper + Claude API) that analyses agent calls to lift conversion rates and consistency.",
      "Run a multi-account content engine producing 85+ videos a month across brand, engineering, sales, CEO, and schools accounts.",
      "Consolidated GA4, Meta ad spend, and sales data into one schema; analysed 531 invoices (KES 35M+) to surface growth drivers and agent performance.",
    ],
  },
  {
    role: "Founder",
    company: "WinWil",
    location: "Nairobi, Kenya",
    period: "2025 — Present",
    current: true,
    points: [
      "Founded WinWil to productise the growth tools I built, leading product, engineering, and go-to-market.",
      "Building Sauti — an AI sales-coaching platform (FastAPI, PostgreSQL with row-level security, Celery/Redis, local Whisper, Claude API, Next.js/Tailwind) now in live pilot at House of Maji.",
      "Deliver freelance web and digital projects under WinWil Digital for clients including Neurominds Africa, Orbit Solutions Rwanda, Levels Hotel, Chemichemi, and WANAC Coaching.",
    ],
  },
  {
    role: "Product Designer & Front-End Developer",
    company: "WANAC",
    location: "Remote · California, USA",
    period: "Feb 2025 — Present",
    current: true,
    points: [
      "Designed and built a scalable web platform with React, Next.js, and Tailwind, shipping reusable, responsive UI components.",
      "Conceptualised and developed Fireteam, a collaborative engagement feature, and integrated AI for personalisation and intelligent assistance.",
      "Implemented authentication and user-validation flows, including social login.",
      "Collaborated on product strategy and architecture — session booking, community modules, and AI assistant integration.",
    ],
  },
  {
    role: "Ideation Specialist",
    company: "Klarecon",
    location: "Remote · Tel Aviv, Israel",
    period: "Feb 2025 — Jun 2025",
    points: [
      "Brainstormed articles, blogs, and viral media for diverse global audiences with content and editorial teams.",
      "Sourced copyright-safe imagery and supported SEO through image relevance, alt-text optimisation, and trend alignment.",
      "Maintained quality control across multiple client publications, improving engagement and reader traffic.",
    ],
  },
  {
    role: "IT Infrastructure & Digital Marketing Manager",
    company: "Levels Hotel",
    location: "Onsite · Nairobi, Kenya",
    period: "Nov 2022 — Jan 2025",
    points: [
      "Led digital marketing and built the hotel's online presence, contributing to events such as the Nairobi Laughbar concept.",
      "Designed and developed the hotel website with an integrated booking system, email confirmations, and payment integration.",
      "Set up and managed Google Workspace, CCTV surveillance, and day-to-day IT infrastructure.",
      "Created and managed social content across Facebook, Instagram, TikTok, LinkedIn, and X, helping turn Levels into a profitable venture.",
    ],
  },
  {
    role: "Digital Marketing Manager & Graphic Designer",
    company: "The Hog House Kenya",
    location: "Nairobi, Kenya",
    period: "Jan 2022 — Apr 2025",
    points: [
      "Set up and managed all digital marketing platforms — Google Analytics, Google Business Profile, Meta Ads, and TikTok.",
      "Designed print and digital marketing materials to strengthen brand identity.",
      "Executed campaigns that increased sales by 75% and boosted social engagement.",
    ],
  },
];

export type Project = {
  name: string;
  tag: string;
  blurb: string;
  stack: string[];
  link?: string;
  linkLabel?: string;
  featured?: boolean;
  status?: string;
};

export const projects: Project[] = [
  {
    name: "Sauti",
    tag: "AI Sales-Coaching SaaS",
    blurb:
      "Multi-tenant platform that transcribes and scores sales calls, then coaches agents to close better. Local Whisper transcription feeds a Claude-powered coaching engine, all behind row-level security. Live pilot at House of Maji.",
    stack: ["FastAPI", "PostgreSQL", "Celery/Redis", "Whisper", "Claude API", "Next.js"],
    status: "Live pilot",
    featured: true,
  },
  {
    name: "WANAC Coaching Platform",
    tag: "Veteran Coaching · Product Design + Front-End",
    blurb:
      "A platform helping US veterans transition into civilian life through personalised coaching. I designed and built the front end and the AI-assisted Fireteam collaboration feature.",
    stack: ["React", "Next.js", "Tailwind", "AI"],
    link: "https://wanac.org",
    linkLabel: "wanac.org",
    featured: true,
  },
  {
    name: "House of Maji — AI Ops",
    tag: "Call Review AI + Lead Tracker AI",
    blurb:
      "Two internal tools in production: a call-review system (Whisper + Claude) that scores agent performance, and a lead tracker that captures, qualifies, and routes inbound inquiries through to after-sales.",
    stack: ["Whisper", "Claude API", "Python", "PostgreSQL"],
    link: "https://houseofmaji.com",
    linkLabel: "houseofmaji.com",
    featured: true,
  },
  {
    name: "Stocks Market Monitor",
    tag: "Financial Dashboard",
    blurb:
      "A dashboard tracking the Kenyan, East African, and US markets in a single view — real-time monitoring for cross-market context.",
    stack: ["React", "Next.js"],
  },
  {
    name: "Levels Hotel Booking",
    tag: "Hospitality Web + Booking",
    blurb:
      "Hotel website with an integrated booking system, automated email confirmations, and payment integration.",
    stack: ["Web", "Booking", "Payments"],
    link: "https://levelshotel.netlify.app",
    linkLabel: "levelshotel.netlify.app",
  },
  {
    name: "Luo League of Nations",
    tag: "Community Platform · Co-founder",
    blurb:
      "A community platform celebrating Luo identity and culture, with a CRM in development. Co-founded and building the product.",
    stack: ["Web", "CRM"],
    link: "https://luoleagueofnations.com",
    linkLabel: "luoleagueofnations.com",
  },
  {
    name: "Neurominds Africa",
    tag: "Client Web Build · WinWil Digital",
    blurb:
      "Website design and front-end build for Neurominds Africa, delivered under WinWil Digital — design, responsive build, and marketing setup.",
    stack: ["Design", "Front-End", "Marketing"],
    link: "https://neurominds.africa",
    linkLabel: "neurominds.africa",
  },
  {
    name: "Orbit Solutions Rwanda",
    tag: "Client Web Build",
    blurb: "Corporate website design and front-end build delivered under WinWil Digital.",
    stack: ["Design", "Front-End"],
    link: "https://orbitsolutionsltd.com",
    linkLabel: "orbitsolutionsltd.com",
  },
  {
    name: "Fedha & GeoPulse",
    tag: "Concepts & Prototypes",
    blurb:
      "Fedha — a youth money-habits app; GeoPulse — an AI sentiment-mapping concept; and the Hydin writing assistant Figma prototype.",
    stack: ["Product", "AI", "Figma"],
  },
];

export type SkillGroup = { title: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Figma → Code"],
  },
  {
    title: "Backend & Data",
    items: ["Python", "FastAPI", "Flask", "PostgreSQL", "Celery / Redis", "Row-Level Security"],
  },
  {
    title: "AI & Automation",
    items: ["Claude API", "Whisper", "Claude Code", "Cursor", "AI Lead Tracking", "Call Analysis"],
  },
  {
    title: "Marketing & Growth",
    items: ["Meta Ads", "Google Ads", "GA4", "GTM", "Conversions API", "Attribution"],
  },
  {
    title: "Design & Content",
    items: ["Product Design (UI/UX)", "Figma", "Prototyping", "Short-form Video", "Brand Identity"],
  },
  {
    title: "Platforms & Tooling",
    items: ["Git", "WordPress / Elementor", "Netlify", "Google Workspace", "AWS (intro)"],
  },
];

export const education = [
  { title: "Diploma in Information Technology", org: "JKUAT", year: "2024" },
  { title: "Product Design", org: "Moringa School", year: "2023" },
  { title: "Software Development", org: "Moringa School", year: "2022" },
];

export const certifications = [
  "AWS Cloud — Intro & Job Roles in the Cloud (2023)",
  "Business Essentials — Google Hustle Academy (2023)",
  "Digital Marketing — Google Digital Skills for Africa (2021)",
  "Alibaba E-Commerce — Wapi Pay Tech Expo (2022)",
];

/* Tech logos strip */
export const techStack = [
  "React", "Next.js", "TypeScript", "Tailwind", "Python", "FastAPI",
  "PostgreSQL", "Redis", "Claude API", "Whisper", "Figma", "GA4",
  "Meta Ads", "Google Ads", "Git", "Netlify",
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
