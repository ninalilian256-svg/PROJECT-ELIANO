/**
 * ─────────────────────────────────────────────────────────────
 *  ELIANO — CENTRAL COMPANY CONFIGURATION
 *  Edit this file to update company-wide details. Anything left
 *  empty ("") is hidden from the public site automatically.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "ELIANO",
  legalName: "ELIANO", // TODO: replace with registered legal entity name
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://eliano.com",
  tagline: "Digital Experiences. Engineered for What's Next.",
  description:
    "ELIANO is a software development studio designing and engineering websites, web applications, mobile apps, custom software and business systems for companies ready to evolve.",
  shortDescription:
    "A software development studio crafting digital products, intelligent systems and custom software with precision.",
  contact: {
    email: "hello@eliano.com", // TODO: confirm public inbox
    careersEmail: "careers@eliano.com", // TODO: confirm
    privacyEmail: "privacy@eliano.com", // TODO: confirm
    phone: "", // optional — hidden when empty
    location: "", // optional — e.g. "Lisbon, Portugal"
    /** Shown on the contact page. Configure to match your real commitment. */
    responseTime: "We aim to reply to every project inquiry within two business days.",
  },
  /** Add a URL to activate a channel. Empty entries render as "coming soon" (not clickable). */
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
    { label: "Instagram", href: "" },
    { label: "Dribbble", href: "" },
  ],
  newsletterEnabled: true,
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Starter Kits", href: "/starter-kits" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  company: [
    { label: "About", href: "/about" },
    { label: "Our Process", href: "/process" },
    { label: "Technology", href: "/technology" },
    { label: "Careers", href: "/careers" },
    { label: "Insights", href: "/insights" },
    { label: "FAQ", href: "/faq" },
  ],
  explore: [
    { label: "Solutions", href: "/solutions" },
    { label: "Industries", href: "/industries" },
    { label: "Our Work", href: "/work" },
    { label: "Starter Kits", href: "/starter-kits" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

/**
 * PLACEHOLDER testimonials. They are rendered with a visible
 * "Placeholder" label. Replace with real, approved client feedback.
 */
export const testimonials = [
  {
    quote:
      "This space is reserved for feedback from a real ELIANO client. Once a project partner approves a statement, it will appear here word for word.",
    name: "Client name",
    role: "Role, Company",
    placeholder: true,
  },
  {
    quote:
      "We only publish testimonials that clients have written and authorised. No invented quotes, no borrowed logos — that is part of how we work.",
    name: "Client name",
    role: "Role, Company",
    placeholder: true,
  },
  {
    quote:
      "Replace this card with a verified testimonial describing the collaboration, the product delivered and what changed for the business.",
    name: "Client name",
    role: "Role, Company",
    placeholder: true,
  },
];

/** Team members. Add a bio once approved copy is available. */
export const team: { name: string; role: string; bio?: string; image?: string }[] = [
  { name: "Lilian", role: "President of the Team", image: "/images/team/lilian.webp" },
  { name: "Ellah", role: "Coordinator & Engineer", image: "/images/team/ellah.webp" },
  { name: "Innocent", role: "Engineer & Designer", image: "/images/team/innocent.webp" },
];

export const values = [
  {
    title: "Precision",
    text: "Every interface, query and deployment is deliberate. We sweat the details others leave for later.",
  },
  {
    title: "Clarity",
    text: "Plain language, transparent estimates and honest trade-offs. You always know where your project stands.",
  },
  {
    title: "Ownership",
    text: "We treat your product like our own — from the first workshop to the hundredth release.",
  },
  {
    title: "Longevity",
    text: "We choose architectures and tools that will still make sense years from now, not just at launch.",
  },
  {
    title: "Craft",
    text: "Engineering and design are crafts. We practise them with care, curiosity and pride.",
  },
  {
    title: "Partnership",
    text: "We work with you, not for you in isolation. Shared context leads to better software.",
  },
];

export const whyEliano = [
  {
    title: "Purpose-driven engineering",
    text: "Each feature is tied to a business outcome. If it doesn't serve your users or your goals, we question it.",
  },
  {
    title: "Modern technologies",
    text: "Contemporary, well-supported frameworks chosen for fit — never for hype.",
  },
  {
    title: "Scalable architecture",
    text: "Foundations designed to grow with your traffic, your team and your ambitions.",
  },
  {
    title: "User-centred design",
    text: "Research-informed interfaces that feel intuitive on the first visit and the thousandth.",
  },
  {
    title: "Reliable development",
    text: "Code reviews, automated tests and staged releases keep quality predictable.",
  },
  {
    title: "Long-term thinking",
    text: "Documentation, handover and ongoing support so your product keeps improving after launch.",
  },
];
