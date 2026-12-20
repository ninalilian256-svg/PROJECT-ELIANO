export type IconName =
  | "globe"
  | "app"
  | "mobile"
  | "code"
  | "enterprise"
  | "design"
  | "api"
  | "integration"
  | "automation"
  | "support";

export type Service = {
  slug: string;
  number: string;
  title: string;
  homeTitle?: string;
  icon: IconName;
  category: string;
  short: string;
  heroHeadline: string;
  description: string;
  problems: string[];
  capabilities: string[];
  deliverables: string[];
  tech: string[];
  related: string[];
  challenges: { title: string; text: string }[];
  solution: string;
  approach: { title: string; text: string }[];
  techConsiderations: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    number: "01",
    title: "Website Development",
    icon: "globe",
    category: "Digital Presence",
    short: "High-performance marketing sites and corporate platforms that load fast, rank well and convert.",
    heroHeadline: "Websites that work as hard as your team.",
    description:
      "We build websites that are more than brochures: fast, accessible, search-friendly platforms that tell your story with clarity and turn visitors into conversations. Every site is engineered for performance and easy for your team to update.",
    problems: [
      "A slow or dated website that undermines credibility",
      "Marketing teams blocked by developers for simple content changes",
      "Poor search visibility and low conversion rates",
      "Inconsistent brand expression across pages and devices",
    ],
    capabilities: [
      "Corporate and marketing websites",
      "Headless CMS implementation",
      "Technical SEO and structured data",
      "Accessibility (WCAG-oriented) builds",
      "Multilingual sites",
      "Analytics and conversion tracking",
    ],
    deliverables: ["Sitemap & content architecture", "Responsive design system", "Production website", "CMS with editor training", "Performance & SEO report"],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Headless CMS"],
    related: ["ui-ux-design", "web-application-development", "maintenance-support"],
    challenges: [
      { title: "Speed equals trust", text: "Visitors abandon slow pages within seconds. Performance is a first impression you cannot afford to lose." },
      { title: "Content bottlenecks", text: "When every update needs a developer, your website falls behind your business." },
      { title: "Invisible to search", text: "Without solid technical foundations, even great content struggles to be found." },
    ],
    solution:
      "We combine editorial design with modern rendering strategies — static generation, edge delivery and optimised media — and pair them with a structured CMS so your team can publish confidently without touching code.",
    approach: [
      { title: "Content first", text: "We map your audiences, messages and conversion paths before drawing a single pixel." },
      { title: "Design system", text: "Reusable components keep the brand consistent and new pages fast to assemble." },
      { title: "Engineered build", text: "Semantic markup, optimised assets and accessibility checks are part of every sprint." },
      { title: "Launch & measure", text: "Redirects, analytics and search console set up properly — then we iterate on real data." },
    ],
    techConsiderations: [
      "Static or hybrid rendering for best-in-class load times",
      "CMS selection based on your editors' workflow, not vendor preference",
      "Image pipelines with modern formats and responsive sizes",
      "Hosting and caching strategy aligned with traffic patterns",
    ],
    faqs: [
      { q: "Can we update the website ourselves?", a: "Yes. We implement a CMS tailored to your content model and train your team to use it." },
      { q: "Do you migrate content from our existing site?", a: "We plan and execute content migration, including URL redirects to protect existing search rankings." },
      { q: "How long does a website project take?", a: "It depends on scope. A focused marketing site typically takes several weeks; larger platforms take longer. We provide a timeline after discovery." },
    ],
  },
  {
    slug: "web-application-development",
    number: "02",
    title: "Web Application Development",
    icon: "app",
    category: "Product Engineering",
    short: "Robust, secure browser-based applications — from customer platforms to complex internal tools.",
    heroHeadline: "Web applications built to scale with your ambition.",
    description:
      "From SaaS products to customer portals and operational tools, we engineer web applications with clean architecture, thoughtful UX and the security your users expect. We focus on maintainable code that your business can build on for years.",
    problems: [
      "Spreadsheets and manual processes that no longer scale",
      "Off-the-shelf tools that force you to adapt your business to them",
      "Legacy applications that are slow, fragile or impossible to extend",
      "Product ideas that need a reliable technical partner to reach market",
    ],
    capabilities: ["SaaS platforms", "Customer & partner portals", "Dashboards and data visualisation", "Role-based access control", "Real-time features", "Payments and subscriptions"],
    deliverables: ["Technical architecture", "UX flows & UI design", "Production application", "Automated test suite", "Deployment pipeline", "Technical documentation"],
    tech: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    related: ["custom-software-development", "api-development", "ui-ux-design"],
    challenges: [
      { title: "Complexity creep", text: "Features pile up and the application becomes harder to change with every release." },
      { title: "Security & data", text: "Users trust you with their data. Authentication, authorisation and auditing must be right from day one." },
      { title: "Performance at scale", text: "What works for ten users often breaks at ten thousand." },
    ],
    solution:
      "We design a modular architecture around your domain, enforce quality with automated testing and continuous delivery, and build interfaces that make complex workflows feel simple.",
    approach: [
      { title: "Domain modelling", text: "We map entities, roles and workflows to create a model that reflects how your business actually works." },
      { title: "Iterative delivery", text: "Short cycles with working software you can review every sprint." },
      { title: "Quality gates", text: "Code review, automated tests and preview environments for every change." },
      { title: "Operate & evolve", text: "Monitoring, error tracking and a roadmap for continued improvement." },
    ],
    techConsiderations: [
      "Monolith-first or service-oriented architecture based on team size and roadmap",
      "Relational vs. document databases chosen by data shape",
      "Authentication standards (OAuth/OIDC, SSO) where required",
      "Observability from the first deployment",
    ],
    faqs: [
      { q: "Can you take over an existing application?", a: "Yes. We start with a technical audit, then propose a plan to stabilise, improve or modernise." },
      { q: "Who owns the source code?", a: "Ownership terms are defined in the contract. Our standard approach is that clients own the code produced for their project once paid." },
      { q: "Do you build MVPs?", a: "Yes. We help define the smallest valuable product and build it on foundations that can grow." },
    ],
  },
  {
    slug: "mobile-app-development",
    number: "03",
    title: "Mobile App Development",
    homeTitle: "Mobile Application Development",
    icon: "mobile",
    category: "Product Engineering",
    short: "Native-quality iOS and Android apps that people keep on their home screen.",
    heroHeadline: "Mobile apps people return to.",
    description:
      "We design and build mobile applications for iOS and Android using cross-platform or native technologies, depending on what your product needs. The goal is always the same: smooth, reliable experiences that earn a place on your users' devices.",
    problems: [
      "Customers expect a dedicated app experience",
      "Field teams need tools that work on the move — even offline",
      "Separate iOS and Android codebases are expensive to maintain",
      "Low ratings caused by crashes or clumsy UX",
    ],
    capabilities: ["Cross-platform apps", "Native iOS & Android", "Offline-first data sync", "Push notifications", "In-app purchases", "App Store & Play Store release"],
    deliverables: ["Product & UX strategy", "App UI design", "iOS & Android builds", "Backend/API integration", "Store submission support"],
    tech: ["React Native", "Expo", "Flutter", "Swift", "Kotlin"],
    related: ["ui-ux-design", "api-development", "maintenance-support"],
    challenges: [
      { title: "Two platforms, one budget", text: "Reaching iOS and Android users without doubling cost and effort." },
      { title: "Unforgiving users", text: "Mobile users delete apps that feel slow or confusing — often after one session." },
      { title: "Store complexity", text: "Review guidelines, signing, releases and versioning add operational overhead." },
    ],
    solution:
      "We recommend the right technical approach for your product, design mobile-native interactions and manage the full release lifecycle — from beta testing to store approval and updates.",
    approach: [
      { title: "Platform strategy", text: "Cross-platform or native — decided by performance, features and long-term cost." },
      { title: "Prototype early", text: "Clickable prototypes tested on real devices before development begins." },
      { title: "Build & test", text: "Automated and device testing across screen sizes and OS versions." },
      { title: "Release & iterate", text: "Staged rollouts, crash monitoring and continuous updates." },
    ],
    techConsiderations: [
      "Cross-platform frameworks for shared code; native modules where needed",
      "Offline storage and conflict resolution for field use",
      "Secure storage of tokens and sensitive data",
      "Over-the-air update strategy where store policies allow",
    ],
    faqs: [
      { q: "Native or cross-platform?", a: "Most business apps benefit from cross-platform development. We recommend native when deep hardware integration or maximum performance is essential." },
      { q: "Do you handle App Store submission?", a: "Yes, we support the full submission process under your developer accounts." },
      { q: "Can the app share a backend with our website?", a: "Absolutely. We often design a single API serving web and mobile clients." },
    ],
  },
  {
    slug: "custom-software-development",
    number: "04",
    title: "Custom Software Development",
    icon: "code",
    category: "Engineering",
    short: "Software shaped precisely around your processes, data and competitive advantage.",
    heroHeadline: "Software shaped around the way you work.",
    description:
      "When off-the-shelf products don't fit, we design and develop custom software that mirrors your operations, encodes your expertise and gives your team tools that genuinely help.",
    problems: [
      "Generic tools that require costly workarounds",
      "Critical knowledge trapped in spreadsheets or individuals",
      "Disconnected systems causing duplicated work and errors",
      "Unique processes that are a competitive advantage",
    ],
    capabilities: ["Bespoke business applications", "Process digitisation", "Legacy modernisation", "Data platforms", "Reporting engines", "Multi-tenant systems"],
    deliverables: ["Requirements specification", "Solution architecture", "Custom application", "Data migration", "Training & documentation"],
    tech: ["TypeScript", "Node.js", "Python", "PostgreSQL", "Docker"],
    related: ["enterprise-software", "system-integrations", "workflow-automation"],
    challenges: [
      { title: "Ill-fitting tools", text: "Licences for software you only half-use, plus manual effort to bridge the gaps." },
      { title: "Hidden process cost", text: "Repetitive tasks consume hours that could be spent on growth." },
      { title: "Risky legacy", text: "Old systems no one wants to touch, yet everyone depends on." },
    ],
    solution:
      "We start by understanding your operations in depth, then design software that fits them — modular, documented and built to be extended as your business evolves.",
    approach: [
      { title: "Process discovery", text: "Workshops and shadowing to understand how work really happens." },
      { title: "Blueprint", text: "Architecture, data model and phased roadmap agreed before build." },
      { title: "Incremental build", text: "Deliver value early with phased releases." },
      { title: "Adoption", text: "Training, documentation and support to ensure the software is used well." },
    ],
    techConsiderations: [
      "Build vs. buy analysis for each component",
      "Data migration and integrity planning",
      "Extensibility through clear module boundaries and APIs",
      "Hosting on cloud or your own infrastructure",
    ],
    faqs: [
      { q: "Is custom software more expensive than SaaS?", a: "Upfront, often yes. Over time, it can be more economical when it replaces multiple licences and manual work. We help you evaluate honestly." },
      { q: "Can you modernise our legacy system gradually?", a: "Yes. We often use incremental strategies that replace parts of a system while it stays operational." },
      { q: "Will we depend on you forever?", a: "No. We document thoroughly and use mainstream technologies so any capable team can maintain the software." },
    ],
  },
  {
    slug: "enterprise-software",
    number: "05",
    title: "Enterprise Software",
    homeTitle: "Enterprise Systems",
    icon: "enterprise",
    category: "Systems",
    short: "Secure, governed systems for complex organisations — ERP, CRM, workflow and data.",
    heroHeadline: "Enterprise systems with startup agility.",
    description:
      "We engineer enterprise-grade platforms — management systems, internal tools and data platforms — with the governance, security and reliability large organisations require, delivered with the speed of a focused product team.",
    problems: [
      "Fragmented systems across departments",
      "Compliance and audit requirements",
      "Rigid vendor platforms that are expensive to customise",
      "Limited visibility into operations and performance",
    ],
    capabilities: ["ERP & CRM systems", "Workflow & approval engines", "Audit logging", "SSO & identity management", "Reporting & BI", "High-availability infrastructure"],
    deliverables: ["Enterprise architecture", "Security model", "Platform modules", "Integration layer", "Operational runbooks"],
    tech: ["TypeScript", "NestJS", "PostgreSQL", "Kubernetes", "Terraform"],
    related: ["custom-software-development", "system-integrations", "maintenance-support"],
    challenges: [
      { title: "Silos", text: "Departments running on separate tools with no single source of truth." },
      { title: "Governance", text: "Permissions, auditability and data retention cannot be an afterthought." },
      { title: "Change management", text: "New systems succeed only when people adopt them." },
    ],
    solution:
      "We build modular platforms with strong identity, permission and audit foundations, integrate them with your existing landscape and roll them out in phases that respect how your organisation operates.",
    approach: [
      { title: "Stakeholder alignment", text: "Map departments, responsibilities and decision rights." },
      { title: "Security by design", text: "Threat modelling, least-privilege access and audit trails from the start." },
      { title: "Phased rollout", text: "Pilot with one team, refine, then scale." },
      { title: "Operate", text: "Monitoring, SLAs and runbooks agreed with your IT team." },
    ],
    techConsiderations: [
      "Integration with existing identity providers",
      "Data residency and retention policies",
      "Infrastructure as code for repeatable environments",
      "Performance testing under realistic load",
    ],
    faqs: [
      { q: "Can you work with our internal IT team?", a: "Yes. We regularly collaborate with in-house teams and adapt to your standards and tooling." },
      { q: "Do you support on-premise deployments?", a: "Where required, we can design for on-premise or hybrid infrastructure." },
      { q: "How do you handle sensitive data?", a: "We follow security best practices — encryption, access control and auditing — and align with your compliance requirements." },
    ],
  },
  {
    slug: "ui-ux-design",
    number: "06",
    title: "UI/UX Design",
    icon: "design",
    category: "Design",
    short: "Research-informed product design that makes complex software feel effortless.",
    heroHeadline: "Design that makes complexity disappear.",
    description:
      "Our design practice blends user research, interaction design and visual craft. We create interfaces that are intuitive, accessible and unmistakably yours — and hand them over as production-ready design systems.",
    problems: [
      "Users struggling to complete key tasks",
      "Inconsistent interfaces across products",
      "High support costs caused by confusing UX",
      "A product that works but doesn't feel premium",
    ],
    capabilities: ["User research & interviews", "Information architecture", "Wireframes & prototypes", "Visual & interaction design", "Design systems", "Usability testing"],
    deliverables: ["Research insights", "User flows", "Interactive prototype", "UI kit & design system", "Developer handoff specs"],
    tech: ["Figma", "Framer", "Design tokens", "Storybook"],
    related: ["website-development", "web-application-development", "mobile-app-development"],
    challenges: [
      { title: "Assumptions", text: "Products designed on guesswork rather than evidence." },
      { title: "Inconsistency", text: "Every screen reinvents buttons, spacing and patterns." },
      { title: "Handoff gaps", text: "Designs that look great but are hard to build faithfully." },
    ],
    solution:
      "We ground design decisions in research, validate them with prototypes and translate them into a living design system that engineers can implement precisely.",
    approach: [
      { title: "Understand", text: "Interviews, analytics review and competitive analysis." },
      { title: "Explore", text: "Flows and wireframes to test structure before style." },
      { title: "Refine", text: "High-fidelity UI with motion and micro-interactions." },
      { title: "Systemise", text: "Tokens and components shared between design and code." },
    ],
    techConsiderations: [
      "Design tokens synchronised with code",
      "Accessibility contrast and focus states built in",
      "Responsive behaviour designed per breakpoint, not scaled",
      "Motion guidelines respecting reduced-motion preferences",
    ],
    faqs: [
      { q: "Do you offer design-only engagements?", a: "Yes. We can deliver design and a design system for your own team to build." },
      { q: "Can you redesign an existing product?", a: "Yes. We begin with a UX audit to identify the highest-impact improvements." },
      { q: "Do you work with our brand guidelines?", a: "Always. We extend existing guidelines for digital use where needed." },
    ],
  },
  {
    slug: "api-development",
    number: "07",
    title: "API Development",
    homeTitle: "API Development & Integrations",
    icon: "api",
    category: "Engineering",
    short: "Well-designed, documented APIs that connect products, partners and data.",
    heroHeadline: "APIs designed as products.",
    description:
      "We design and build secure, versioned APIs — REST or GraphQL — that power your applications and open your platform to partners. Clear contracts, thorough documentation and predictable performance come as standard.",
    problems: ["Web and mobile apps duplicating business logic", "Partners asking for programmatic access", "Undocumented internal endpoints", "Unreliable or slow data exchange"],
    capabilities: ["REST & GraphQL APIs", "API gateway & rate limiting", "OAuth2 & API keys", "Webhooks & events", "OpenAPI documentation", "Versioning strategy"],
    deliverables: ["API specification", "Implemented API", "Developer documentation", "SDK or examples", "Monitoring dashboards"],
    tech: ["Node.js", "GraphQL", "PostgreSQL", "Redis", "OpenAPI"],
    related: ["system-integrations", "web-application-development", "mobile-app-development"],
    challenges: [
      { title: "Fragile contracts", text: "Changes that silently break clients and partners." },
      { title: "Security exposure", text: "Every endpoint is a potential attack surface." },
      { title: "Poor developer experience", text: "Integrations stall when documentation is missing." },
    ],
    solution: "We design APIs contract-first, secure them with proven standards and publish documentation developers actually enjoy using.",
    approach: [
      { title: "Contract first", text: "Define resources and schemas before implementation." },
      { title: "Secure", text: "Authentication, authorisation, validation and rate limiting." },
      { title: "Document", text: "Generated reference docs plus practical guides." },
      { title: "Observe", text: "Latency, errors and usage tracked per client." },
    ],
    techConsiderations: ["REST vs. GraphQL based on consumers", "Idempotency and retries for reliability", "Caching strategy at gateway and data layers", "Backwards-compatible versioning"],
    faqs: [
      { q: "REST or GraphQL?", a: "It depends on your clients and data. We often recommend REST for public APIs and GraphQL for complex front-end needs." },
      { q: "Can you document our existing API?", a: "Yes. We can audit, document and improve existing APIs." },
      { q: "Do you build webhooks?", a: "Yes, including signing, retries and delivery logs." },
    ],
  },
  {
    slug: "system-integrations",
    number: "08",
    title: "System Integrations",
    icon: "integration",
    category: "Connectivity",
    short: "Connect CRMs, ERPs, payment providers and SaaS tools into one coherent flow of data.",
    heroHeadline: "Every system, speaking the same language.",
    description:
      "We connect the tools your business relies on — CRM, ERP, accounting, e-commerce, payment and communication platforms — so data flows automatically, accurately and securely between them.",
    problems: ["Manual re-entry of data between systems", "Conflicting records across tools", "No single view of customers or operations", "Brittle integrations that fail silently"],
    capabilities: ["Third-party API integration", "Payment gateway integration", "CRM & ERP connectors", "Data synchronisation", "ETL pipelines", "Error handling & alerting"],
    deliverables: ["Integration map", "Connectors & middleware", "Sync monitoring", "Runbooks"],
    tech: ["Node.js", "Python", "Stripe", "HubSpot", "Webhooks"],
    related: ["api-development", "workflow-automation", "enterprise-software"],
    challenges: [
      { title: "Data drift", text: "When systems disagree, decisions rest on unreliable numbers." },
      { title: "Silent failures", text: "Integrations that break without anyone noticing." },
      { title: "Vendor limits", text: "Rate limits and API quirks that require careful engineering." },
    ],
    solution: "We map data ownership across systems, build resilient connectors with retries and alerting, and give you visibility into every sync.",
    approach: [
      { title: "Map", text: "Identify systems, data owners and flows." },
      { title: "Design", text: "Define transformations, conflict rules and schedules." },
      { title: "Build", text: "Resilient connectors with logging and retries." },
      { title: "Monitor", text: "Alerts and dashboards for integration health." },
    ],
    techConsiderations: ["Event-driven vs. scheduled synchronisation", "Handling API rate limits and pagination", "Secure credential storage", "Reconciliation reporting"],
    faqs: [
      { q: "Which systems can you integrate?", a: "Any system with a documented API or data export. We assess feasibility during discovery." },
      { q: "What happens if an integration fails?", a: "We design retries, dead-letter handling and alerts so failures are visible and recoverable." },
      { q: "Can integrations be real-time?", a: "Where the source systems support webhooks or events, yes." },
    ],
  },
  {
    slug: "workflow-automation",
    number: "09",
    title: "Workflow Automation",
    homeTitle: "Automation & Digital Transformation",
    icon: "automation",
    category: "Transformation",
    short: "Remove repetitive work and digitise processes so your team can focus on what matters.",
    heroHeadline: "Automate the routine. Elevate the work.",
    description:
      "We identify repetitive, error-prone tasks across your organisation and replace them with reliable automated workflows — from document generation and approvals to notifications, reporting and AI-assisted processing.",
    problems: ["Teams spending hours on repetitive tasks", "Paper or email-based approvals", "Errors from manual data handling", "Slow turnaround for customers"],
    capabilities: ["Process mapping", "Approval workflows", "Document generation", "Scheduled reporting", "AI-assisted processing", "No-code/low-code where appropriate"],
    deliverables: ["Process audit", "Automation roadmap", "Implemented workflows", "Monitoring & handover"],
    tech: ["n8n", "Zapier", "Python", "Node.js", "LLM APIs"],
    related: ["system-integrations", "custom-software-development", "enterprise-software"],
    challenges: [
      { title: "Invisible waste", text: "Small manual tasks add up to significant lost time." },
      { title: "Human error", text: "Copy-paste mistakes that ripple into costly problems." },
      { title: "Change resistance", text: "Automation must support people, not alienate them." },
    ],
    solution: "We audit processes, prioritise automation by impact and effort, and implement workflows with clear ownership and monitoring.",
    approach: [
      { title: "Audit", text: "Map current processes and quantify effort." },
      { title: "Prioritise", text: "Rank opportunities by value and feasibility." },
      { title: "Automate", text: "Build workflows with the simplest reliable tooling." },
      { title: "Measure", text: "Track usage and refine over time." },
    ],
    techConsiderations: ["Choosing between low-code platforms and custom code", "Human-in-the-loop steps for sensitive decisions", "Responsible use of AI with data privacy in mind", "Audit trails for automated actions"],
    faqs: [
      { q: "Do you use AI in automation?", a: "Where it adds value and data policies allow, we integrate AI models for tasks like classification and summarisation — always with appropriate human oversight." },
      { q: "Will automation replace our staff?", a: "Our goal is to remove repetitive work so people can focus on higher-value tasks." },
      { q: "Can we start small?", a: "Yes. We often begin with a single high-impact workflow." },
    ],
  },
  {
    slug: "maintenance-support",
    number: "10",
    title: "Maintenance & Support",
    icon: "support",
    category: "Operations",
    short: "Proactive care, monitoring and continuous improvement for live products.",
    heroHeadline: "Launch is the beginning.",
    description:
      "Software needs care to stay secure, fast and relevant. Our maintenance and support plans cover monitoring, updates, bug fixes and ongoing improvements — so your product keeps getting better after go-live.",
    problems: ["Outdated dependencies and security vulnerabilities", "No one responsible when something breaks", "Performance degrading over time", "A backlog of improvements that never gets done"],
    capabilities: ["Uptime & error monitoring", "Security patching", "Dependency updates", "Bug fixing", "Performance optimisation", "Feature iterations"],
    deliverables: ["Support agreement", "Monitoring setup", "Monthly reports", "Improvement roadmap"],
    tech: ["Sentry", "GitHub Actions", "Docker", "Cloud monitoring"],
    related: ["web-application-development", "website-development", "mobile-app-development"],
    challenges: [
      { title: "Security debt", text: "Unpatched dependencies are one of the most common causes of breaches." },
      { title: "Unclear ownership", text: "When issues arise, response times matter." },
      { title: "Stagnation", text: "Products that don't evolve lose users to those that do." },
    ],
    solution: "We provide structured support plans with defined response times, proactive monitoring and a shared roadmap for continuous improvement.",
    approach: [
      { title: "Onboard", text: "Audit codebase, infrastructure and documentation." },
      { title: "Stabilise", text: "Fix critical issues and set up monitoring." },
      { title: "Maintain", text: "Regular updates, patches and health checks." },
      { title: "Improve", text: "Planned iterations based on analytics and feedback." },
    ],
    techConsiderations: ["Automated dependency and vulnerability scanning", "Backup and disaster recovery testing", "Clear escalation paths", "Change management for production releases"],
    faqs: [
      { q: "Do you support software you didn't build?", a: "Yes, after an onboarding audit to understand the codebase and its risks." },
      { q: "What response times do you offer?", a: "Response times are defined per support plan and agreed in writing." },
      { q: "Is support billed monthly?", a: "Support is usually structured as a monthly plan; the exact model is agreed per client." },
    ],
  },
];

export const homeServiceSlugs = [
  "website-development",
  "web-application-development",
  "mobile-app-development",
  "custom-software-development",
  "enterprise-software",
  "ui-ux-design",
  "api-development",
  "workflow-automation",
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
