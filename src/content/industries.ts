export type Industry = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  challenges: string[];
  opportunities: string[];
  solutions: string[];
  contribution: string;
};

export const industries: Industry[] = [
  {
    slug: "ecommerce-retail",
    title: "E-commerce & Retail",
    short: "Storefronts, inventory and customer experiences that convert.",
    intro: "Retail moves fast. Customers expect instant pages, accurate stock and seamless checkout across every channel.",
    challenges: ["Slow storefronts hurting conversion", "Disconnected inventory across channels", "Manual order and fulfilment processes", "Limited personalisation"],
    opportunities: ["Headless commerce for performance", "Unified inventory and order management", "Loyalty and customer accounts", "Automated fulfilment notifications"],
    solutions: ["E-commerce platforms", "Customer portals", "Inventory dashboards", "Mobile shopping apps"],
    contribution: "We design fast, conversion-focused storefronts and connect them to inventory, payments and logistics so the whole operation runs as one system.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    short: "Patient-centred digital tools built with privacy at the core.",
    intro: "Healthcare organisations need digital tools that reduce administrative load while protecting sensitive information.",
    challenges: ["Heavy administrative workload", "Fragmented patient communication", "Strict privacy and data requirements", "Legacy scheduling systems"],
    opportunities: ["Online booking and reminders", "Secure patient portals", "Internal workflow automation", "Operational dashboards"],
    solutions: ["Booking platforms", "Patient portals", "Clinic management systems", "Telehealth interfaces"],
    contribution: "We build privacy-conscious systems with strict access control and work alongside your compliance advisors to meet applicable regulations.",
  },
  {
    slug: "finance-fintech",
    title: "Finance & Fintech",
    short: "Secure, precise software for financial products and operations.",
    intro: "Financial services demand accuracy, security and auditability — and customers increasingly expect consumer-grade experiences.",
    challenges: ["Security and regulatory expectations", "Complex data reconciliation", "Legacy core systems", "Demanding user experience standards"],
    opportunities: ["Client onboarding portals", "Reporting and analytics dashboards", "Payment integrations", "Process automation for back-office tasks"],
    solutions: ["Customer portals", "Dashboards & analytics", "Internal platforms", "API integrations"],
    contribution: "We engineer secure, auditable applications with clean interfaces, and integrate them carefully with existing financial systems and providers.",
  },
  {
    slug: "education",
    title: "Education",
    short: "Learning platforms and admin tools for modern institutions.",
    intro: "Educators and training providers need platforms that make learning accessible and administration effortless.",
    challenges: ["Disjointed learning tools", "Manual enrolment and administration", "Engagement in digital learning", "Accessibility requirements"],
    opportunities: ["Custom learning platforms", "Enrolment and payment flows", "Progress tracking dashboards", "Mobile learning apps"],
    solutions: ["Learning platforms", "Student portals", "Admin systems", "Mobile apps"],
    contribution: "We design accessible, engaging learning experiences and the back-office systems that keep institutions running smoothly.",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    short: "Property platforms, CRMs and tools for agents and investors.",
    intro: "Real estate is relationship- and information-driven. The right software helps teams respond faster and present properties beautifully.",
    challenges: ["Scattered listings and lead data", "Slow response to enquiries", "Manual document workflows", "Limited portfolio insights"],
    opportunities: ["Listing platforms with rich search", "Agent CRMs", "Tenant and owner portals", "Portfolio analytics"],
    solutions: ["Property websites", "CRM systems", "Customer portals", "Dashboards"],
    contribution: "We build elegant property experiences and the CRM and portal infrastructure behind them.",
  },
  {
    slug: "logistics-transportation",
    title: "Logistics & Transportation",
    short: "Real-time visibility across fleets, shipments and operations.",
    intro: "Logistics depends on timing and visibility. Software that connects people, vehicles and data creates a measurable operational edge.",
    challenges: ["Limited real-time visibility", "Paper-based proof of delivery", "Disconnected carrier systems", "Route and capacity planning"],
    opportunities: ["Tracking dashboards", "Driver mobile apps", "Carrier integrations", "Automated customer notifications"],
    solutions: ["Operations dashboards", "Mobile field apps", "Integration platforms", "Customer tracking portals"],
    contribution: "We connect field, fleet and office through mobile apps, integrations and live dashboards.",
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    short: "Guest experiences and operations, beautifully connected.",
    intro: "Hospitality brands compete on experience. Digital touchpoints should feel as considered as the service itself.",
    challenges: ["Dependence on third-party booking channels", "Disconnected guest data", "Manual operational coordination", "Inconsistent digital brand experience"],
    opportunities: ["Direct booking platforms", "Guest apps and digital concierge", "Staff coordination tools", "Loyalty programmes"],
    solutions: ["Booking platforms", "Branded websites", "Internal platforms", "Mobile apps"],
    contribution: "We craft premium guest-facing experiences and practical tools for the teams behind them.",
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    short: "Client portals, automation and knowledge systems for expert firms.",
    intro: "Consultancies, legal, accounting and agency firms sell expertise. Software should free experts to spend time where it counts.",
    challenges: ["Time lost to administration", "Insecure document exchange", "Scattered client information", "Inconsistent delivery processes"],
    opportunities: ["Secure client portals", "Document automation", "Practice management systems", "Knowledge bases"],
    solutions: ["Customer portals", "Business management systems", "Workflow automation", "CRM"],
    contribution: "We streamline client delivery with secure portals, automation and systems that reflect how your firm works.",
  },
  {
    slug: "startups-technology",
    title: "Startups & Technology",
    short: "From validated idea to scalable product.",
    intro: "Startups need to move quickly without building foundations they'll regret. The right partner helps balance speed and quality.",
    challenges: ["Limited runway and time-to-market pressure", "No in-house technical team yet", "Uncertain product-market fit", "Scaling an MVP"],
    opportunities: ["MVP development", "Product design sprints", "Scalable SaaS architecture", "Technical due diligence support"],
    solutions: ["SaaS products", "Mobile apps", "Custom platforms", "Dashboards"],
    contribution: "We act as a product and engineering partner — helping define the MVP, build it well and scale it as traction grows.",
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
