/**
 * TECHNOLOGY STACK — EDITABLE.
 * Only list technologies ELIANO actually uses or intends to offer.
 * `icon` must match an export name from the `simple-icons` package (or be omitted).
 */
export type TechItem = { name: string; icon?: string };
export type TechCategory = { key: string; title: string; description: string; items: TechItem[] };

export const techCategories: TechCategory[] = [
  {
    key: "frontend",
    title: "Frontend",
    description: "Fast, accessible interfaces built with component-driven frameworks.",
    items: [
      { name: "React", icon: "siReact" },
      { name: "Next.js", icon: "siNextdotjs" },
      { name: "TypeScript", icon: "siTypescript" },
      { name: "Tailwind CSS", icon: "siTailwindcss" },
      { name: "Vue.js", icon: "siVuedotjs" },
      { name: "Three.js", icon: "siThreedotjs" },
    ],
  },
  {
    key: "backend",
    title: "Backend",
    description: "Reliable services, APIs and business logic.",
    items: [
      { name: "Node.js", icon: "siNodedotjs" },
      { name: "NestJS", icon: "siNestjs" },
      { name: "Python", icon: "siPython" },
      { name: "FastAPI", icon: "siFastapi" },
      { name: "Laravel", icon: "siLaravel" },
      { name: "GraphQL", icon: "siGraphql" },
    ],
  },
  {
    key: "mobile",
    title: "Mobile",
    description: "Cross-platform and native apps for iOS and Android.",
    items: [
      { name: "React Native", icon: "siReact" },
      { name: "Expo", icon: "siExpo" },
      { name: "Flutter", icon: "siFlutter" },
      { name: "Swift", icon: "siSwift" },
      { name: "Kotlin", icon: "siKotlin" },
    ],
  },
  {
    key: "databases",
    title: "Databases",
    description: "Data stores chosen by the shape of your data.",
    items: [
      { name: "PostgreSQL", icon: "siPostgresql" },
      { name: "MySQL", icon: "siMysql" },
      { name: "MongoDB", icon: "siMongodb" },
      { name: "Redis", icon: "siRedis" },
      { name: "Supabase", icon: "siSupabase" },
    ],
  },
  {
    key: "cloud",
    title: "Cloud & Infrastructure",
    description: "Scalable hosting with sensible cost control.",
    items: [
      { name: "Vercel", icon: "siVercel" },
      { name: "Google Cloud", icon: "siGooglecloud" },
      { name: "Cloudflare", icon: "siCloudflare" },
      { name: "DigitalOcean", icon: "siDigitalocean" },
      { name: "Firebase", icon: "siFirebase" },
    ],
  },
  {
    key: "devops",
    title: "DevOps",
    description: "Automated, repeatable delivery pipelines.",
    items: [
      { name: "Docker", icon: "siDocker" },
      { name: "Kubernetes", icon: "siKubernetes" },
      { name: "GitHub Actions", icon: "siGithubactions" },
      { name: "Terraform", icon: "siTerraform" },
    ],
  },
  {
    key: "ai",
    title: "AI & Automation",
    description: "Responsible AI features and workflow automation.",
    items: [
      { name: "LangChain", icon: "siLangchain" },
      { name: "Anthropic API", icon: "siAnthropic" },
      { name: "n8n", icon: "siN8n" },
      { name: "Zapier", icon: "siZapier" },
    ],
  },
  {
    key: "integrations",
    title: "APIs & Integrations",
    description: "Payments, CRM, commerce and communication platforms.",
    items: [
      { name: "Stripe", icon: "siStripe" },
      { name: "PayPal", icon: "siPaypal" },
      { name: "Shopify", icon: "siShopify" },
      { name: "HubSpot", icon: "siHubspot" },
    ],
  },
];
