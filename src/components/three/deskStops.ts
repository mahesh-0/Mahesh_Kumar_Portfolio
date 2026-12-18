/** Every interactive object on the desk, with where the camera goes and where it leads. */
export type DeskId = "overview" | "monitor" | "laptop" | "phone" | "book" | "letter" | "poster" | "lamp";

export type Stop = {
  id: DeskId;
  label: string;
  title: string;
  body: string;
  cta?: string;
  to?: string; // route
  href?: string; // external / file
  cam: [number, number, number];
  target: [number, number, number];
};

export const stops: Stop[] = [
  {
    id: "overview",
    label: "The desk",
    title: "Welcome to my desk",
    body: "Everything I build starts here. Each object opens a part of my work. Click anything, or follow the tour.",
    cam: [0, 2.5, 6.4],
    target: [0, 0.65, -0.3],
  },
  {
    id: "monitor",
    label: "Monitor · Work",
    title: "Selected work",
    body: "Four products: a hospital SaaS on web, iOS and Android, an e-signature platform, a scheduling simulator and a booking marketplace.",
    cta: "Open work",
    to: "/work",
    cam: [0, 1.6, 3.2],
    target: [0, 0.82, -1],
  },
  {
    id: "phone",
    label: "Phone · Bridgely One",
    title: "Apps on iOS & Android",
    body: "This is Bridgely One's patient app: doctor booking, live token queues and wallet billing, shipped to both app stores.",
    cta: "Read the case study",
    to: "/work/bridgely-one",
    cam: [0.95, 1.05, 2.35],
    target: [1.3, 0.2, 0.25],
  },
  {
    id: "laptop",
    label: "Laptop · Experience",
    title: "Where I've worked",
    body: "Software Engineer at The Right Hand, building healthcare SaaS. Before that, two years at Orotron on a production e-signature platform.",
    cta: "See experience",
    to: "/experience",
    cam: [-1.0, 1.5, 2.5],
    target: [-1.85, 0.12, 0.05],
  },
  {
    id: "book",
    label: "Book · Skills",
    title: "The Skills Book",
    body: "Ten chapters, from React and NestJS to payments, security, documents and the AI engineering I'm learning now.",
    cta: "Open the book",
    to: "/skills",
    cam: [1.8, 1.8, 2.1],
    target: [2.25, -0.2, 0],
  },
  {
    id: "poster",
    label: "Frame · Résumé",
    title: "My résumé",
    body: "The one-page version, ready to download or forward to your team.",
    cta: "Download résumé",
    href: "/Mahesh-Kumar-Nalluri-Resume.pdf",
    cam: [-1.25, 1.75, 1.3],
    target: [-1.55, 1.45, -2.2],
  },
  {
    id: "letter",
    label: "Letter · Contact",
    title: "Let's build it together",
    body: "Tell me what you're building. I reply within 24 hours with questions, a rough timeline and an estimate.",
    cta: "Start a project",
    to: "/contact",
    cam: [0.3, 1.9, 2.4],
    target: [0.3, -0.3, 0.75],
  },
];

export const tourOrder: DeskId[] = ["overview", "monitor", "phone", "laptop", "book", "poster", "letter"];

export const stopById = Object.fromEntries(stops.map((s) => [s.id, s])) as Record<DeskId, Stop>;
