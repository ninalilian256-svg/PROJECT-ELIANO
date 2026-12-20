/**
 * INSIGHTS — editable content structure (file-based CMS).
 * Add a new object to publish an article. All articles are original
 * ELIANO editorial content; no external quotations are attributed.
 */
export type Post = {
  slug: string;
  title: string;
  category: "Engineering" | "Design" | "Strategy" | "Mobile";
  date: string; // ISO
  author: string;
  excerpt: string;
  image: string;
  readTime: string;
  featured?: boolean;
  sections: { id: string; heading: string; paragraphs: string[]; list?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "build-vs-buy-software-decision",
    title: "Build or buy? A practical framework for your next software decision",
    category: "Strategy",
    date: "2025-01-14",
    author: "ELIANO Editorial Team",
    excerpt: "Off-the-shelf tools are fast to adopt. Custom software fits like a glove. Here is how to decide which is right for each part of your business.",
    image: "/images/insight-strategy.jpg",
    readTime: "7 min read",
    featured: true,
    sections: [
      {
        id: "why-it-matters",
        heading: "Why the decision matters",
        paragraphs: [
          "Few technology choices shape a company as much as whether to build or buy its core systems. The decision affects cost, speed, flexibility and, ultimately, how differentiated your operations can become.",
          "There is no universal answer. The right choice usually differs from one capability to the next — which is why a framework is more useful than a rule.",
        ],
      },
      {
        id: "when-to-buy",
        heading: "When buying makes sense",
        paragraphs: ["Commodity capabilities — email, accounting, payroll — are solved problems. Buying lets you benefit from years of product investment you could never justify alone."],
        list: ["The process is standard across your industry", "You can adapt your workflow without losing advantage", "Time-to-value is the top priority", "Vendor pricing remains reasonable as you scale"],
      },
      {
        id: "when-to-build",
        heading: "When building makes sense",
        paragraphs: ["Build when the capability is part of what makes your business distinctive, or when the cost of workarounds exceeds the cost of a tailored tool."],
        list: ["The process is a competitive advantage", "You are paying for many tools to cover one workflow", "Integrations between tools are fragile", "You need full control of data and roadmap"],
      },
      {
        id: "hybrid",
        heading: "The hybrid path",
        paragraphs: [
          "Most mature organisations land on a hybrid: buy the commodity, build the differentiator and invest in integrations that make everything work as one.",
          "Start by mapping your processes, marking which ones are strategic, and estimating the true cost of the status quo — including time lost to manual work.",
        ],
      },
    ],
  },
  {
    slug: "designing-for-performance",
    title: "Performance is a design decision",
    category: "Design",
    date: "2024-12-03",
    author: "ELIANO Editorial Team",
    excerpt: "Speed is often treated as an engineering afterthought. The best digital products treat it as a core part of the experience from the first sketch.",
    image: "/images/insight-design.jpg",
    readTime: "5 min read",
    sections: [
      { id: "perceived-speed", heading: "Perceived speed", paragraphs: ["Users don't measure milliseconds; they feel them. Layout stability, immediate feedback and progressive loading all shape how fast a product feels.", "Designers influence this directly by deciding what appears first, how content reserves its space and how transitions communicate progress."] },
      { id: "budgets", heading: "Set budgets early", paragraphs: ["A performance budget — limits on page weight, number of requests or interaction latency — gives designers and engineers a shared constraint to work within."], list: ["Define budgets per page type", "Review budgets during design critiques", "Automate checks in the deployment pipeline"] },
      { id: "motion", heading: "Motion with purpose", paragraphs: ["Animation should guide attention and explain change. Done well, it makes interfaces feel faster. Done poorly, it adds delay. Always respect reduced-motion preferences."] },
    ],
  },
  {
    slug: "scalable-architecture-for-growing-products",
    title: "Architecture that grows with your product",
    category: "Engineering",
    date: "2024-11-12",
    author: "ELIANO Editorial Team",
    excerpt: "Premature complexity slows teams down; neglected foundations slow them down later. How to find the balance.",
    image: "/images/insight-engineering.jpg",
    readTime: "8 min read",
    sections: [
      { id: "start-simple", heading: "Start simple, structured", paragraphs: ["For most new products, a well-organised modular monolith is faster to build and easier to operate than a fleet of microservices.", "The key is clear internal boundaries, so that individual modules can be extracted later if scale demands it."] },
      { id: "data", heading: "Get the data model right", paragraphs: ["Code is easy to change; data is not. Investing time in a thoughtful data model pays dividends for the life of the product."] },
      { id: "observability", heading: "Observe from day one", paragraphs: ["Logging, metrics and error tracking are cheap to add early and expensive to retrofit."], list: ["Structured logs with request identifiers", "Dashboards for key user journeys", "Alerting on symptoms users would notice"] },
    ],
  },
  {
    slug: "cross-platform-mobile-in-practice",
    title: "Cross-platform mobile development in practice",
    category: "Mobile",
    date: "2024-10-08",
    author: "ELIANO Editorial Team",
    excerpt: "Cross-platform frameworks have matured significantly. Here is how we evaluate when they are the right fit.",
    image: "/images/insight-engineering.jpg",
    readTime: "6 min read",
    sections: [
      { id: "landscape", heading: "The landscape today", paragraphs: ["Modern cross-platform frameworks can deliver experiences that feel at home on both iOS and Android, with a single codebase for most of the application."] },
      { id: "criteria", heading: "Our evaluation criteria", paragraphs: ["We consider several factors before recommending an approach."], list: ["Depth of hardware and OS integration required", "Performance sensitivity of key interactions", "Team skills and long-term maintenance", "Code sharing with web applications"] },
      { id: "conclusion", heading: "Choosing deliberately", paragraphs: ["The best choice is the one that serves your product and users over its lifetime — not the one that is trending this year."] },
    ],
  },
  {
    slug: "automation-without-losing-the-human-touch",
    title: "Automation without losing the human touch",
    category: "Strategy",
    date: "2024-09-17",
    author: "ELIANO Editorial Team",
    excerpt: "The goal of automation is not to remove people from the process — it is to give them time for the work that needs judgement.",
    image: "/images/insight-strategy.jpg",
    readTime: "4 min read",
    sections: [
      { id: "where-to-start", heading: "Where to start", paragraphs: ["Look for tasks that are frequent, rule-based and error-prone. These are usually the best early candidates."] },
      { id: "human-in-loop", heading: "Keep humans in the loop", paragraphs: ["For decisions with financial, legal or personal impact, design workflows where automation prepares and people approve."] },
      { id: "measure", heading: "Measure and refine", paragraphs: ["Track how workflows are used and where exceptions occur. Automation should evolve with the process it supports."] },
    ],
  },
];

export const postCategories = ["All", "Strategy", "Engineering", "Design", "Mobile"] as const;
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
