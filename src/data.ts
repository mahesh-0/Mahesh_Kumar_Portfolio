// All portfolio content lives here, so copy changes never touch components.

export const profile = {
  name: "Mahesh Kumar Nalluri",
  short: "Mahesh",
  role: "Full-stack engineer",
  location: "Bengaluru, India",
  email: "maheshkumarnalluri7@gmail.com",
  // TODO: replace with your real profile URL and WhatsApp number
  linkedin: "https://www.linkedin.com/in/mahesh-nalluri",
  whatsapp: "916302480643", // country code + number, no +. Empty hides the button.
};

export const stats = [
  { value: "2+ yrs", label: "shipping production code" },
  { value: "2 stores", label: "apps live on iOS & Android" },
  { value: "2 SaaS", label: "multi-tenant platforms built" },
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
    icon: "phone",
    title: "iOS & Android apps",
    body: "Cross-platform apps with Capacitor or React Native, published to the App Store and Google Play for you.",
    tags: "Capacitor · React Native · Firebase",
  },
  {
    icon: "web",
    title: "Web apps & SaaS",
    body: "Multi-tenant platforms, admin dashboards and customer portals that stay fast as they grow.",
    tags: "React · Next.js · TanStack",
  },
  {
    icon: "calendar",
    title: "Booking & payments",
    body: "Appointment systems, prepaid wallets, Razorpay billing, SMS alerts and Reserve with Google.",
    tags: "Razorpay · MSG91 · Google APIs",
  },
  {
    icon: "server",
    title: "Backends & APIs",
    body: "Secure REST APIs with JWT, RBAC and OTP login, background jobs and real-time updates.",
    tags: "NestJS · Postgres · Redis · Socket.IO",
  },
];

export type Project = {
  slug: string;
  index: string;
  title: string;
  kicker: string;
  summary: string;
  tech: string[];
  visual: "health" | "esign" | "sim";
  caseStudy?: boolean;
};

export const projects: Project[] = [
  {
    slug: "bridgely-one",
    index: "01",
    title: "Bridgely One",
    kicker: "Healthcare SaaS · Web + iOS + Android",
    summary:
      "Multi-tenant hospital platform: doctor and scan booking, daily token queues, prepaid wallet billing and Reserve with Google. Shipped as web, iOS and Android apps.",
    tech: ["NestJS", "React 18", "PostgreSQL", "Prisma", "Redis", "Bull", "Socket.IO", "Capacitor"],
    visual: "health",
    caseStudy: true,
  },
  {
    slug: "e-signature",
    index: "02",
    title: "E-Signature Platform",
    kicker: "Document SaaS · Orotron",
    summary:
      "Browser PDF editor with drag-and-drop fields, drawn, typed and uploaded signatures, enforced signing order, OTP and 2FA.",
    tech: ["React", "TypeScript", "TanStack", "PDF.js", "pdf-lib", "EditorJS"],
    visual: "esign",
  },
  {
    slug: "os-simulator",
    index: "03",
    title: "OS Scheduling Simulator",
    kicker: "Interactive tool · Open source",
    summary:
      "11 CPU and disk scheduling algorithms with animated timelines, disk-head traversal and playback controls, in the browser.",
    tech: ["React", "TypeScript", "Animation"],
    visual: "sim",
  },
];

export const experience = [
  {
    when: "Aug 2026 — Now",
    role: "Software Engineer",
    org: "The Right Hand",
    body: "Building Bridgely One, a multi-tenant hospital SaaS: booking engine with daily tokens, Reserve with Google, Razorpay prepaid wallet, Redis + Bull jobs, Socket.IO, and patient apps shipped to the App Store and Google Play.",
    tech: "NestJS · React 18 · TypeScript · PostgreSQL · Prisma · Redis · Bull · Socket.IO",
  },
  {
    when: "Nov 2024 — Mar 2026",
    role: "Junior Software Engineer",
    org: "Orotron",
    body: "Production e-signature platform: browser PDF editor, 16+ custom EditorJS plugins, JWT/RBAC auth with OTP 2FA, multi-method signature capture, Web Worker + IndexedDB rendering.",
    tech: "React · TypeScript · Node.js · Express · TanStack · PDF.js · pdf-lib",
  },
  {
    when: "2020 — 2024",
    role: "B.Tech, Computer Science",
    org: "RGUKT Ongole",
    body: "CGPA 8.9.",
    tech: "",
  },
];

export const skillGroups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "TanStack Query & Router", "Redux"] },
  { title: "Mobile", items: ["Capacitor", "React Native", "iOS & Android builds", "Play Store & App Store releases"] },
  { title: "Backend", items: ["Node.js", "NestJS", "Express", "REST APIs", "Socket.IO", "Microservices"] },
  { title: "Data", items: ["PostgreSQL", "Prisma ORM", "Redis", "Bull queues", "Firebase"] },
  { title: "Auth & payments", items: ["JWT", "OAuth 2.0", "RBAC", "OTP / 2FA", "Razorpay", "MSG91"] },
  { title: "AI (learning)", items: ["LLM APIs", "Prompt engineering", "Streaming responses", "Python"] },
];

export const process = [
  { n: "01", title: "Discovery call", body: "We scope features, timeline and budget in 30 minutes." },
  { n: "02", title: "Design & prototype", body: "Clickable screens you approve before any code is written." },
  { n: "03", title: "Build in sprints", body: "Weekly demos on a live staging link, so you always see progress." },
  { n: "04", title: "Launch & support", body: "Deployment, App Store and Play Store submission, and handover docs." },
];

export const caseStudy = {
  problem:
    "Hospitals juggled phone bookings, paper tokens and walk-ins for doctors and diagnostic scans. Every hospital needed its own rules, and patients had no way to find and book them from Google Search or Maps.",
  meta: [
    { k: "Role", v: "Software Engineer" },
    { k: "Timeline", v: "Aug 2026 — ongoing" },
    { k: "Platforms", v: "Web · iOS · Android" },
    { k: "Stack", v: "NestJS · React · Postgres" },
  ],
  built: [
    { title: "Booking engine", body: "Doctor and scan scheduling with booking limits, auto-acceptance and daily sequential tokens shared across online and walk-in bookings." },
    { title: "Reserve with Google", body: "Patients find and book hospital appointments straight from Google Search and Maps, with safeguards on live bookings." },
    { title: "Prepaid wallet & billing", body: "Razorpay recharges, monthly usage limits, low-balance alerts and MSG91 SMS." },
    { title: "Real-time backend", body: "Redis caching, Bull background jobs and Socket.IO for live queue and notification updates." },
    { title: "Patient apps on the stores", body: "React patient app packaged with Capacitor and published to Google Play and the App Store." },
    { title: "Admin & super-admin", body: "Hospital administration dashboards and a super-admin console for onboarding new hospitals." },
  ],
  // TODO: replace [X] with real numbers when you have them
  outcomes: [
    { v: "[X]", k: "hospitals onboarded" },
    { v: "[X]", k: "bookings per month" },
    { v: "3", k: "platforms from one codebase" },
  ],
};
