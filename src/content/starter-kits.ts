export type StarterKit = {
  slug: string;
  name: string;
  category: string;
  title: string;
  description: string;
  bestFor: string;
  image: string;
  previewHref: string;
  downloadHref: string;
  fileSize: string;
  files: string[];
  features: string[];
};

/** Original, dependency-free website templates by ELIANO. */
export const starterKits: StarterKit[] = [
  {
    slug: "nova-landing",
    name: "Nova",
    category: "Landing page",
    title: "Nova — Landing page starter",
    description:
      "A bold dark landing page for digital studios, SaaS products and startups. Features a CSS-built analytics dashboard in the hero, service cards, featured work, stats, a testimonial panel and a bright conversion-focused CTA.",
    bestFor: "Product launches, studio homepages and campaign landing pages.",
    image: "/images/templates/nova-landing.webp",
    previewHref: "/template-previews/landing/index.html",
    downloadHref: "/templates/nova-landing-starter.zip",
    fileSize: "9.8 KB",
    files: ["index.html", "styles.css", "script.js", "README.md"],
    features: [
      "Animated dashboard hero built with pure CSS",
      "Services, work, stats, about and CTA sections",
      "Sticky glass header with mobile menu",
      "Scroll reveals that respect reduced motion",
      "Colour tokens collected at the top of styles.css",
      "Responsive down to 360px",
    ],
  },
  {
    slug: "mara-voss-portfolio",
    name: "Mara Voss",
    category: "Portfolio",
    title: "Mara Voss — Portfolio starter",
    description:
      "A warm editorial portfolio for designers, art directors and creative studios. Oversized serif headlines, a scrolling keyword band, four CSS-only project covers, a services list and a dark contact section.",
    bestFor: "Freelance designers, art directors, photographers and small studios.",
    image: "/images/templates/mara-voss-portfolio.webp",
    previewHref: "/template-previews/portfolio/index.html",
    downloadHref: "/templates/mara-voss-portfolio-starter.zip",
    fileSize: "8.6 KB",
    files: ["index.html", "styles.css", "script.js", "README.md"],
    features: [
      "Editorial hero with mixed sans and italic serif type",
      "Scrolling marquee band (paused for reduced motion)",
      "Four project covers drawn entirely in CSS",
      "About, services and quote sections",
      "Accessible mobile navigation with Escape to close",
      "Easy to swap CSS art for your own images",
    ],
  },
  {
    slug: "brightline-business",
    name: "Brightline",
    category: "Business & consulting",
    title: "Brightline — Business & consulting starter",
    description:
      "A light, trustworthy site for consultancies, agencies and professional services firms. Includes a services grid, four-step process, results band, accessible FAQ accordion and a strong enquiry panel.",
    bestFor: "Consultancies, agencies, advisors and B2B service firms.",
    image: "/images/templates/brightline-business.webp",
    previewHref: "/template-previews/business/index.html",
    downloadHref: "/templates/brightline-business-starter.zip",
    fileSize: "9.7 KB",
    files: ["index.html", "styles.css", "script.js", "README.md"],
    features: [
      "Split hero with a CSS-built performance panel",
      "Four service cards with capability lists",
      "Four-step process and results band",
      "Accessible FAQ accordion with animated icon",
      "Sticky header and responsive mobile menu",
      "Warm paper palette with navy, blue and amber tokens",
    ],
  },
];

export const kitIncludes = [
  {
    title: "No build step",
    text: "Plain HTML, CSS and JavaScript. Open index.html in a browser and start editing — no installs, bundlers or frameworks.",
  },
  {
    title: "Commented, readable code",
    text: "Semantic markup and organised stylesheets with brand colours, fonts and radius collected in :root variables.",
  },
  {
    title: "Responsive & accessible",
    text: "Fluid layouts for phones, tablets and desktops, keyboard-friendly menus, focus styles and reduced-motion support.",
  },
  {
    title: "Zero dependencies",
    text: "No external fonts, images, libraries or tracking scripts. Every kit works offline and loads almost instantly.",
  },
  {
    title: "README in every kit",
    text: "A short quick-start guide and customisation checklist so you know exactly which lines to change first.",
  },
  {
    title: "Sample content only",
    text: "Names, quotes, logos and figures are illustrative placeholders. Replace them with your own approved content before launch.",
  },
];

export const kitSteps = [
  {
    title: "Download & unzip",
    text: "Grab the .zip for the kit you like and extract it wherever you keep your website files.",
  },
  {
    title: "Rebrand & replace",
    text: "Change the tokens in styles.css, swap the copy and links, then replace any sample artwork or figures.",
  },
  {
    title: "Publish anywhere",
    text: "Upload the four files to any static host — Netlify, Cloudflare Pages, GitHub Pages or your existing server.",
  },
];
