/**
 * DEMONSTRATION PROJECTS
 * Every entry below is an illustrative concept, not a real client engagement.
 * `demo: true` renders a visible "Demonstration project" label.
 * Replace with authorised case studies. Only add `results` that are verified.
 */
export type Project = {
  slug: string;
  title: string;
  category: "Web App" | "Mobile" | "Website" | "Platform" | "Dashboard";
  industry: string;
  year: string;
  summary: string;
  overview: string;
  client: string | null;
  challenge: string;
  strategy: string;
  design: string;
  development: string[];
  tech: string[];
  results: string[] | null;
  palette: { from: string; to: string; accent: string };
  featured: boolean;
  demo: boolean;
};

export const projects: Project[] = [
  {
    slug: "atlas-operations-suite",
    title: "Atlas Operations Suite",
    category: "Platform",
    industry: "Logistics",
    year: "Concept",
    summary: "A unified operations platform concept connecting dispatch, fleet tracking and customer notifications.",
    overview: "Atlas illustrates how a mid-sized logistics operator could replace disconnected spreadsheets and phone calls with one real-time operations platform for dispatchers, drivers and customers.",
    client: null,
    challenge: "Dispatch teams juggling multiple tools with no single view of shipments, causing delays and repetitive customer calls.",
    strategy: "Start with the dispatcher's daily workflow, then extend to a driver app and customer tracking page — all powered by one event-driven backend.",
    design: "A calm, information-dense interface with map-first navigation, status colour coding and keyboard shortcuts for power users.",
    development: ["Event-driven backend with real-time updates", "Driver mobile app with offline proof of delivery", "Customer tracking links with automated notifications", "Carrier API integrations"],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "React Native"],
    results: null,
    palette: { from: "#182E0C", to: "#0C1A05", accent: "#B8D94A" },
    featured: true,
    demo: true,
  },
  {
    slug: "lumen-health-portal",
    title: "Lumen Patient Portal",
    category: "Web App",
    industry: "Healthcare",
    year: "Concept",
    summary: "A privacy-first patient portal concept for bookings, records access and secure messaging.",
    overview: "Lumen demonstrates a patient-facing portal designed around clarity and trust: book appointments, receive reminders and communicate securely with clinic staff.",
    client: null,
    challenge: "Clinic staff spending significant time on phone bookings and reminders, with patients lacking a single place for their information.",
    strategy: "Prioritise the highest-volume task — booking — then layer in reminders, documents and messaging.",
    design: "Generous spacing, large touch targets and accessible contrast for a broad audience across ages and abilities.",
    development: ["Role-based access and audit logging", "Calendar availability engine", "Encrypted document storage", "SMS and email reminder workflows"],
    tech: ["React", "Next.js", "PostgreSQL", "Node.js"],
    results: null,
    palette: { from: "#0C2126", to: "#12240F", accent: "#DFEEF4" },
    featured: true,
    demo: true,
  },
  {
    slug: "maison-commerce",
    title: "Maison Commerce",
    category: "Website",
    industry: "E-commerce",
    year: "Concept",
    summary: "A headless luxury storefront concept with editorial product storytelling.",
    overview: "Maison shows how a premium retail brand could merge editorial content and commerce in one fast, immersive storefront.",
    client: null,
    challenge: "A template storefront that felt generic and loaded slowly on mobile, misrepresenting a premium brand.",
    strategy: "Headless architecture separating the storefront from commerce logic, enabling rich storytelling without compromising speed.",
    design: "Editorial layouts, full-bleed imagery and restrained motion inspired by luxury print.",
    development: ["Headless commerce integration", "Static generation with incremental updates", "Optimised image pipeline", "Analytics and conversion tracking"],
    tech: ["Next.js", "Shopify", "Tailwind CSS", "Vercel"],
    results: null,
    palette: { from: "#122906", to: "#243A10", accent: "#B8D94A" },
    featured: true,
    demo: true,
  },
  {
    slug: "pulse-field-app",
    title: "Pulse Field App",
    category: "Mobile",
    industry: "Professional Services",
    year: "Concept",
    summary: "An offline-first mobile app concept for field inspections and reporting.",
    overview: "Pulse illustrates a mobile tool for inspectors to capture checklists, photos and signatures on site — even without connectivity.",
    client: null,
    challenge: "Paper forms re-typed at the office, causing delays and transcription errors.",
    strategy: "Offline-first data model with background sync and automatic PDF report generation.",
    design: "One-handed use, high-contrast outdoor mode and progressive checklists.",
    development: ["Offline storage with conflict resolution", "Camera and signature capture", "Automated PDF reports", "Admin dashboard for templates"],
    tech: ["React Native", "Expo", "Node.js", "PostgreSQL"],
    results: null,
    palette: { from: "#1A2E10", to: "#4E6B15", accent: "#F6F8EE" },
    featured: false,
    demo: true,
  },
  {
    slug: "meridian-analytics",
    title: "Meridian Analytics",
    category: "Dashboard",
    industry: "Finance",
    year: "Concept",
    summary: "An executive analytics dashboard concept unifying finance and operations data.",
    overview: "Meridian demonstrates a leadership dashboard that consolidates data from accounting, CRM and operations tools into shared KPIs.",
    client: null,
    challenge: "Monthly reports assembled manually from several systems, always out of date by the time they were read.",
    strategy: "Automated data pipelines feeding a governed metrics layer and a focused set of executive views.",
    design: "Dark, high-contrast data visualisation with clear hierarchy and drill-down interactions.",
    development: ["ETL pipelines from third-party APIs", "Metrics layer with definitions", "Role-based dashboards", "Scheduled email digests"],
    tech: ["Python", "PostgreSQL", "React", "TypeScript"],
    results: null,
    palette: { from: "#0C1A05", to: "#182E0C", accent: "#B8D94A" },
    featured: false,
    demo: true,
  },
  {
    slug: "harbor-booking",
    title: "Harbor Booking",
    category: "Web App",
    industry: "Hospitality",
    year: "Concept",
    summary: "A direct-booking platform concept for boutique hospitality brands.",
    overview: "Harbor illustrates a direct booking experience that reduces reliance on third-party channels while reflecting a boutique brand's character.",
    client: null,
    challenge: "High commission costs from booking channels and a disconnected guest experience.",
    strategy: "A branded booking engine integrated with property management and payment providers.",
    design: "Immersive imagery, frictionless date selection and a three-step checkout.",
    development: ["Availability and rate engine", "Payment provider integration", "Guest accounts and itineraries", "Automated confirmation emails"],
    tech: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    results: null,
    palette: { from: "#3E5238", to: "#122906", accent: "#B8D94A" },
    featured: false,
    demo: true,
  },
];

export const projectCategories = ["All", "Platform", "Web App", "Website", "Mobile", "Dashboard"] as const;
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
