// All portfolio content lives here, so copy changes never touch components.
// Source: Mahesh's resume (Dec 2026).

export const profile = {
  name: "Mahesh Kumar Nalluri",
  short: "Mahesh",
  role: "Software Engineer",
  location: "Bengaluru, India",
  email: "maheshkumarnalluri7@gmail.com",
  // TODO: check this is your exact LinkedIn profile URL
  linkedin: "https://www.linkedin.com/in/mahesh-nalluri",
  github: "https://github.com/mahesh-0",
  whatsapp: "916302480643", // country code + number, no +. Empty hides the button.
  resume: "/Mahesh-Kumar-Nalluri-Resume.pdf",
  summary:
    "Software engineer building production-grade, multi-tenant SaaS platforms with React, TypeScript, Node.js, NestJS and PostgreSQL. I build complex business workflows, document processing, booking engines, authentication, payments and real-time features, and ship them to the web, iOS and Android.",
};

export const stats = [
  { value: "2+", unit: "years", label: "shipping production software" },
  { value: "2", unit: "SaaS", label: "multi-tenant platforms shipped" },
  { value: "iOS", unit: "+ Android", label: "apps delivered with Capacitor" },
  { value: "16+", unit: "plugins", label: "custom EditorJS plugins built" },
];

export const stack = [
  "React", "Next.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Prisma",
  "Redis", "Socket.IO", "Capacitor", "React Native", "Razorpay", "Firebase", "TanStack",
];

export type Service = {
  icon: "phone" | "web" | "calendar" | "server";
  title: string;
  body: string;
  tags: string;
};

export const services: Service[] = [
  {
    icon: "web",
    title: "Web apps & SaaS",
    body: "Multi-tenant platforms, admin dashboards and customer portals with clean architecture that stays fast as it grows.",
    tags: "React · Next.js · TanStack",
  },
  {
    icon: "phone",
    title: "iOS & Android apps",
    body: "Cross-platform mobile apps from one codebase, packaged with Capacitor or React Native and delivered to the stores.",
    tags: "Capacitor · React Native · Firebase",
  },
  {
    icon: "calendar",
    title: "Booking & payments",
    body: "Appointment engines, token queues, prepaid wallets, Razorpay billing, SMS alerts and Reserve with Google.",
    tags: "Razorpay · MSG91 · Google APIs",
  },
  {
    icon: "server",
    title: "Backends & APIs",
    body: "Secure REST APIs with JWT, RBAC and OTP 2FA, background jobs, caching and real-time updates.",
    tags: "NestJS · Postgres · Redis · Socket.IO",
  },
];

export type Visual = "health" | "esign" | "sim" | "booking";

export type Project = {
  slug: string;
  index: string;
  title: string;
  titleItalic: string;
  kicker: string;
  year: string;
  role: string;
  platforms: string;
  summary: string;
  tech: string[];
  visual: Visual;
  accent: string;
  brief: string;
  built: { title: string; body: string }[];
  highlights: { v: string; k: string }[];
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "bridgely-one",
    index: "01",
    title: "Bridgely",
    titleItalic: "One",
    kicker: "Healthcare SaaS",
    year: "2026 — now",
    role: "Software Engineer · The Right Hand",
    platforms: "Web · iOS · Android",
    summary:
      "A multi-tenant hospital management platform: patient booking, hospital administration, super-admin operations and onboarding, shipped to the web, iOS and Android.",
    tech: ["NestJS", "React 18", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Bull", "Socket.IO", "Capacitor", "Razorpay", "MSG91"],
    visual: "health",
    accent: "#d4ff4f",
    brief:
      "Hospitals were juggling phone bookings, paper tokens and walk-ins for doctors and diagnostic scans. Every hospital needed its own rules, and patients had no way to find and book them from Google Search or Maps.",
    built: [
      { title: "Booking engine", body: "Doctor and diagnostic scan scheduling with booking restrictions, automated acceptance and daily sequential tokens shared across online and walk-in bookings." },
      { title: "Reserve with Google", body: "Patients discover and book hospital appointments straight from Google Search and Maps, with safeguards that protect live booking integrations." },
      { title: "Prepaid wallet & billing", body: "Razorpay recharge orders, monthly usage limits, low-balance alerts and MSG91 messaging credits." },
      { title: "Real-time backend", body: "Redis caching, Bull background jobs and Socket.IO for asynchronous processing, notifications and live updates." },
      { title: "Patient apps on iOS & Android", body: "React patient booking apps delivered to iOS and Android with Capacitor." },
      { title: "Admin & super-admin", body: "Hospital administration dashboards and super-admin interfaces for operations and onboarding new hospitals." },
    ],
    highlights: [
      { v: "3", k: "platforms from one React codebase" },
      { v: "Multi", k: "tenant: every hospital has its own rules" },
      { v: "Live", k: "queue updates over Socket.IO" },
    ],
  },
  {
    slug: "e-signature",
    index: "02",
    title: "E-Signature",
    titleItalic: "Platform",
    kicker: "Document SaaS",
    year: "2024 — 2026",
    role: "Junior Software Engineer · Orotron",
    platforms: "Web",
    summary:
      "A production e-signature platform for document creation, digital signing workflows and multi-tenant workspaces, with a full PDF editor in the browser.",
    tech: ["React", "TypeScript", "TanStack Router", "TanStack Query", "Node.js", "Express", "PDF.js", "pdf-lib", "EditorJS", "Web Workers", "Comlink", "IndexedDB"],
    visual: "esign",
    accent: "#9db4ff",
    brief:
      "Teams needed to prepare, send and sign documents entirely in the browser, across separate workspaces, with the security and audit trail that legal documents demand.",
    built: [
      { title: "Multi-page PDF editor", body: "Drag-and-drop field placement, resizable components, document navigation and real-time overflow detection, all in the browser." },
      { title: "Signature capture", body: "Drawn, typed and uploaded signatures with 20+ fonts, OTP verification and enforced signing order." },
      { title: "Rich document editor", body: "EditorJS extended with 16+ custom plugins for headings, tables, alignment, colour, indentation and AI-powered content generation." },
      { title: "Secure auth", body: "JWT with refresh tokens, role-based access control and OTP-based two-factor authentication." },
      { title: "Document pipeline", body: "PDF generation, editing, watermarking, image merging and DOCX parsing, integrated with backend services." },
      { title: "Fast rendering", body: "Heavy PDF work moved to Web Workers with Comlink, plus virtual scrolling and IndexedDB caching." },
    ],
    highlights: [
      { v: "16+", k: "custom editor plugins" },
      { v: "20+", k: "signature fonts" },
      { v: "2FA", k: "OTP verification on every signer" },
    ],
  },
  {
    slug: "os-scheduling-simulator",
    index: "03",
    title: "Scheduling",
    titleItalic: "Simulator",
    kicker: "Interactive tool",
    year: "Personal project",
    role: "Design & engineering",
    platforms: "Web",
    summary:
      "A web simulator for 11 CPU and disk scheduling algorithms, with animated timelines, disk-head traversal, benchmarking and saved history.",
    tech: ["React", "TypeScript", "Firebase Auth", "Firestore", "Data visualisation"],
    visual: "sim",
    accent: "#6fe3c8",
    brief:
      "Operating-system scheduling is usually taught with static diagrams. I wanted students to watch algorithms run, compare them side by side and see the numbers change.",
    built: [
      { title: "11 algorithms", body: "CPU scheduling (FCFS, SJF, Priority, Round Robin) and disk scheduling (FCFS, SCAN, C-SCAN, LOOK, C-LOOK) in one tool." },
      { title: "Animated playback", body: "Real-time visualisations with playback controls for execution timelines and disk-head traversal." },
      { title: "Metrics", body: "Waiting, turnaround and response time, context switches, CPU utilisation and seek-time statistics." },
      { title: "Benchmarking", body: "Side-by-side algorithm comparison with CSV export for analysis and reports." },
      { title: "Accounts & history", body: "Firebase Auth and Firestore for user accounts and persistent simulation history." },
    ],
    highlights: [
      { v: "11", k: "algorithms" },
      { v: "CSV", k: "export for reports" },
      { v: "Saved", k: "history per user" },
    ],
    link: { label: "View code on GitHub", href: "https://github.com/mahesh-0/process-disk-scheduling-algorithms" },
  },
  {
    slug: "servicehub",
    index: "04",
    title: "Service",
    titleItalic: "Hub",
    kicker: "Booking marketplace",
    year: "Personal project",
    role: "Full-stack engineering",
    platforms: "Web",
    summary:
      "A full-stack service booking platform with separate roles for users, providers and admins: discovery, booking and the whole booking lifecycle.",
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "REST APIs"],
    visual: "booking",
    accent: "#ffb86b",
    brief:
      "Local service providers needed one place to list services and manage bookings, and customers needed to find, book and track them without phone calls.",
    built: [
      { title: "Three roles", body: "Role-based access for users, providers and admins, each with their own workflow." },
      { title: "REST API", body: "Node.js and Express APIs for authentication, service listings and the booking lifecycle." },
      { title: "Booking flows", body: "Responsive React + TypeScript frontend with dynamic booking flows and live status updates." },
      { title: "Data model", body: "MongoDB schema for users, services, bookings and reviews, designed to scale." },
    ],
    highlights: [
      { v: "3", k: "user roles" },
      { v: "End-to-end", k: "booking lifecycle" },
      { v: "Reviews", k: "built into the model" },
    ],
  },
];

export const experience = [
  {
    when: "Aug 2026 — Present",
    role: "Software Engineer",
    org: "The Right Hand",
    project: "bridgely-one",
    tech: ["NestJS", "React 18", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Bull", "Socket.IO"],
    points: [
      "Building Right Hand / Bridgely One, a multi-tenant hospital management SaaS for patient booking, hospital administration, super-admin operations and hospital onboarding.",
      "Engineering the appointment booking system: doctor and diagnostic scan scheduling, booking restrictions, automated acceptance and daily sequential tokens across online and walk-in bookings.",
      "Integrating Reserve with Google so patients can discover and book appointments through Google Search and Maps, with safeguards for live booking integrations.",
      "Developing a prepaid wallet and billing system on Razorpay: recharge orders, monthly usage limits, low-balance alerts and MSG91 messaging credits.",
      "Integrating Redis caching, Bull background jobs and Socket.IO for async processing, notifications and real-time updates.",
      "Developing React patient booking apps, hospital admin dashboards and super-admin interfaces, delivered to iOS and Android with Capacitor.",
    ],
  },
  {
    when: "Nov 2024 — Mar 2026",
    role: "Junior Software Engineer",
    org: "Orotron",
    project: "e-signature",
    tech: ["React", "TypeScript", "Node.js", "Express", "TanStack Query", "PDF.js", "pdf-lib"],
    points: [
      "Contributed to a production e-signature platform: document creation, digital signing workflows and multi-tenant workspace management, frontend and backend.",
      "Engineered a React + TypeScript app on TanStack Router and TanStack Query with a scalable frontend architecture.",
      "Built a browser-based multi-page PDF editor with drag-and-drop fields, resizable components, navigation and real-time overflow detection.",
      "Implemented JWT auth with refresh tokens, RBAC and OTP-based two-factor authentication.",
      "Extended EditorJS with 16+ custom plugins for formatting, tables, alignment, indentation and AI-powered content generation.",
      "Built drawn, typed and uploaded signature capture with OTP verification and enforced signing order.",
      "Optimised PDF rendering with Web Workers, Comlink, virtual scrolling and IndexedDB caching.",
    ],
  },
];

export const education = [
  { when: "2020 — 2024", title: "B.Tech, Computer Science", place: "RGUKT Ongole", score: "CGPA 8.9" },
  { when: "2018 — 2020", title: "Pre-University Course", place: "RGUKT Ongole", score: "CGPA 8.5" },
  { when: "SSC", title: "Secondary School Certificate", place: "ZP High School, Peda Alavalapadu", score: "CGPA 10.0" },
];

/** Chapters of the skills book. */
export const skillChapters = [
  { title: "Languages", note: "What I write in every day.", items: ["TypeScript", "JavaScript", "Python"] },
  { title: "Frontend", note: "Interfaces that feel fast.", items: ["React", "Next.js", "HTML & CSS", "Tailwind CSS", "TanStack Query", "React Query", "Redux", "React Router", "TanStack Router"] },
  { title: "Backend & APIs", note: "Services that stay up.", items: ["Node.js", "NestJS", "Express", "Socket.IO", "RESTful APIs", "HTTP & JSON", "API design", "Microservices", "Modular backend design"] },
  { title: "Data", note: "Where it all lives.", items: ["PostgreSQL", "Prisma ORM", "Redis", "Bull queues", "MongoDB", "Firestore"] },
  { title: "Mobile", note: "One codebase, two stores.", items: ["Capacitor", "React Native", "iOS builds", "Android builds"] },
  { title: "Security", note: "Locked down by default.", items: ["JWT & refresh tokens", "OAuth 2.0", "RBAC", "2FA / OTP", "Firebase Auth"] },
  { title: "Integrations", note: "Plugged into the real world.", items: ["Razorpay", "MSG91", "Google APIs", "Reserve with Google", "Firebase"] },
  { title: "Documents", note: "PDFs, editors and signatures.", items: ["EditorJS", "pdf-lib", "pdfjs-dist", "html2canvas", "dnd-kit", "react-rnd", "Web Workers", "Comlink", "IndexedDB"] },
  { title: "AI engineering", note: "Currently learning.", items: ["LLM APIs", "Tokenization", "Context management", "Prompt engineering", "Streaming responses", "Multimodal AI", "AI app architecture", "Reliability & cost"] },
  { title: "Tools & craft", note: "How I work.", items: ["Git & GitHub", "VS Code", "Postman", "Bruno", "OOP", "Async programming", "System design basics"] },
];

export const process = [
  { n: "01", title: "Discovery call", body: "We scope features, timeline and budget in 30 minutes." },
  { n: "02", title: "Design & prototype", body: "Clickable screens you approve before any code is written." },
  { n: "03", title: "Build in sprints", body: "Weekly demos on a live staging link, so you always see progress." },
  { n: "04", title: "Launch & support", body: "Deployment, App Store and Play Store delivery, and handover docs." },
];
