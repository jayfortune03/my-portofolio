export type StackKnowledge = {
  name: string;
  category: "Frontend" | "Backend" | "Mobile" | "Cloud & Data" | "Architecture";
  aliases: string[];
  explanation: string;
  usedFor: string[];
  usedInProjects: string[];
};

export type ProjectTraining = {
  name: string;
  aliases: string[];
  summary: string;
  domain: string;
  responsibilities: string[];
  stackRole: string[];
  highlights: string[];
};

export type WebsiteStructure = {
  aliases: string[];
  summary: string;
  sections: Array<{
    name: string;
    purpose: string;
  }>;
  stack: string[];
  architecture: string[];
  optimizations: string[];
};

export const websiteStructure: WebsiteStructure = {
  aliases: [
    "website",
    "portfolio website",
    "portfolio ini",
    "website ini",
    "struktur website",
    "struktur portfolio",
    "tech stack website",
    "dibuat pakai apa",
    "web ini pakai apa",
  ],
  summary:
    "This portfolio is a Next.js App Router site with a home page, one case-study page per project under /projects, a scroll-driven 3D career journey, light and dark themes, and an OpenAI-backed portfolio Q&A assistant with local fallback.",
  sections: [
    {
      name: "Home",
      purpose:
        "Introduces Nicholas as a Full Stack Engineer and shows his latest delivery: the LioJastip revamp, estimated at about 4 months, delivered in about 3 weeks and launched at IMBEX 2026.",
    },
    {
      name: "Work",
      purpose:
        "Features the two Lion Parcel projects (LioJastip and lionparcel.com & Sender Dashboard) with their product flows.",
    },
    {
      name: "Journey",
      purpose:
        "A scroll-driven 3D route of career stops from 2021 to the IMBEX 2026 launch, with a 2D timeline on mobile and reduced-motion devices.",
    },
    {
      name: "Projects",
      purpose:
        "A filterable list of every project, each linking to its own case-study page with the problem, what Nicholas built, outcomes and stack.",
    },
    {
      name: "How I work",
      purpose:
        "Explains Nicholas's agentic delivery workflow: ticket and acceptance criteria first, code mapping with GitNexus and Serena, building with coding agents, deep review and QA handover.",
    },
    {
      name: "Stack",
      purpose:
        "Groups Nicholas's frontend, backend, mobile, cloud, and data technologies.",
    },
    {
      name: "Certification",
      purpose:
        "Shows the Hacktiv8 Full Stack JavaScript Immersive foundation and certificate links.",
    },
    {
      name: "Contact",
      purpose:
        "Provides CV download and direct contact channels including email, WhatsApp, GitHub, and LinkedIn.",
    },
  ],
  stack: [
    "Next.js App Router",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui with Radix primitives",
    "Lucide icons",
    "Framer Motion",
    "Three.js with React Three Fiber and Drei",
    "OpenAI Responses API via a server route",
  ],
  architecture: [
    "Portfolio content lives in shared data modules so page sections and the assistant can reuse the same source of truth.",
    "The OpenAI API key stays server-side in /api/assistant and is never exposed to the browser.",
    "The assistant falls back to local trained answers if OpenAI is unavailable or not configured.",
    "Sections are server-rendered; only interactive parts (header, journey, project filter, assistant) ship client JavaScript.",
    "The 3D journey is dynamically imported only on capable desktops when the section nears the viewport, and falls back to a 2D timeline on mobile, low-resource or reduced-motion devices.",
    "Each project has a statically generated case-study page with its own metadata, JSON-LD and sitemap entry.",
  ],
  optimizations: [
    "Client bundle stays smaller because assistant training data is handled by the server route.",
    "Theme state is stored in localStorage and synced with CSS variables.",
    "Active navigation is handled client-side to show the current section while scrolling.",
    "OpenAI output is capped and instructed to stay concise for cost control.",
  ],
};

export const stackKnowledge: StackKnowledge[] = [
  {
    name: "Agentic coding & Jira workflow",
    category: "Architecture",
    aliases: ["agentic coding", "agentic", "ai coding", "ai-assisted", "jira", "workflow"],
    explanation:
      "Nicholas uses agentic coding and Jira-based workflows in his engineering work. This describes his development process, not ownership of an AI model or NLP system.",
    usedFor: ["AI-assisted coding", "Jira-based task tracking and engineering workflow"],
    usedInProjects: ["lionparcel.com & Sender Dashboard", "LioJastip"],
  },
  {
    name: "React",
    category: "Frontend",
    aliases: ["react", "reactjs", "react.js"],
    explanation:
      "React is one of Nicholas's main UI tools for building CRM dashboards, operational views, and interactive web flows.",
    usedFor: [
      "Dashboard and CRM interface development",
      "Component-based frontend architecture",
      "Stateful operational workflows",
    ],
    usedInProjects: ["LioJastip", "HappyHomes CRM"],
  },
  {
    name: "Next.js",
    category: "Frontend",
    aliases: ["next", "nextjs", "next.js"],
    explanation:
      "Next.js is used by Nicholas for typed, production-ready web applications with clear frontend structure and strong routing patterns.",
    usedFor: [
      "Real estate operation platforms",
      "Internal admin tools",
      "Material commerce and procurement flows",
    ],
    usedInProjects: ["Real Estate Management", "Amani Supplier", "Amani Contractor"],
  },
  {
    name: "Nuxt 3 / SSR",
    category: "Frontend",
    aliases: [
      "nuxt",
      "nuxt.js",
      "nuxt 3",
      "ssr",
      "server side rendering",
      "server-side rendering",
      "seo",
      "public website",
      "lion parcel",
      "lionparcel",
    ],
    explanation:
      "Nuxt 3 SSR is used by Nicholas for Lion Parcel's sender-dashboard UI and selected-menu migration from a legacy Vue SPA, alongside localized website content, shipping-rate UI, and customer-support integrations.",
    usedFor: [
      "Sender-dashboard UI and selected-menu migration from Vue SPA to Nuxt SSR",
      "Public content and localized i18n flows",
      "Responsive Malaysia shipping rates and API-backed banners",
      "Customer-support integration work",
    ],
    usedInProjects: ["lionparcel.com & Sender Dashboard"],
  },
  {
    name: "Vue.js",
    category: "Frontend",
    aliases: ["vue", "vuejs", "vue.js", "vue 2", "vue 3"],
    explanation:
      "Vue appears in Nicholas's CRM and enterprise micro-frontend work, as well as Lion Parcel's existing SPA shipment flows and selected-menu migration to Nuxt SSR.",
    usedFor: [
      "CRM interfaces",
      "Enterprise internal modules",
      "Micro-frontend delivery with Vue 3 and Vite",
      "Existing SPA shipment-flow maintenance and selected-menu migration to Nuxt SSR",
    ],
    usedInProjects: [
      "Marketa Chat",
      "AP2T / ACMT / RTR",
      "lionparcel.com & Sender Dashboard",
    ],
  },
  {
    name: "TypeScript",
    category: "Architecture",
    aliases: ["typescript", "ts", "typed javascript"],
    explanation:
      "TypeScript is a core part of Nicholas's stack for keeping frontend and backend contracts safer in larger applications.",
    usedFor: [
      "Typed frontend development",
      "Backend API implementation",
      "Reducing runtime mistakes in multi-module apps",
    ],
    usedInProjects: [
      "lionparcel.com & Sender Dashboard",
      "LioJastip",
      "Real Estate Management",
      "Amani Supplier",
      "QC Mobile",
      "AP2T / ACMT / RTR",
    ],
  },
  {
    name: "Node.js / Express",
    category: "Backend",
    aliases: ["node", "node.js", "express", "express.js", "express.ts"],
    explanation:
      "Node.js and Express are used by Nicholas to build backend APIs for CRM, real estate operations, mobile apps, and chat systems.",
    usedFor: [
      "REST API development",
      "CRM backend services",
      "Real-time status and payment flows",
    ],
    usedInProjects: [
      "Real Estate Management",
      "HappyHomes CRM",
      "QC Mobile",
      "Marketa Chat",
    ],
  },
  {
    name: "NestJS",
    category: "Backend",
    aliases: ["nestjs", "nest", "nest.js"],
    explanation:
      "NestJS is used for more structured backend services where modular architecture and maintainability matter.",
    usedFor: [
      "Material management backend services",
      "Admin platform APIs",
      "Structured service modules",
    ],
    usedInProjects: ["Amani Supplier"],
  },
  {
    name: "Golang / Gin",
    category: "Backend",
    aliases: ["golang", "go", "gin", "go gin"],
    explanation:
      "Golang with Gin appears in Nicholas's stack for backend services that need clean structure and efficient API handling.",
    usedFor: [
      "Contractor-facing backend APIs",
      "Commerce and payment-related flows",
      "Clean backend architecture",
    ],
    usedInProjects: ["Amani Contractor"],
  },
  {
    name: "PostgreSQL",
    category: "Cloud & Data",
    aliases: ["postgresql", "postgres", "sql", "database"],
    explanation:
      "PostgreSQL is Nicholas's main relational database choice for operational data, CRM records, transactions, inventory, and reporting.",
    usedFor: [
      "Operational data modeling",
      "Transaction and CRM records",
      "Inventory, procurement, and reporting data",
    ],
    usedInProjects: [
      "Real Estate Management",
      "Amani Supplier",
      "Amani Contractor",
      "QC Mobile",
      "Marketa Chat",
    ],
  },
  {
    name: "Server-Sent Events",
    category: "Architecture",
    aliases: ["sse", "server-sent events", "server sent events", "real time", "realtime", "real-time"],
    explanation:
      "SSE is one of Nicholas's practical real-time tools for one-way status updates such as payments, material orders, and operational monitoring.",
    usedFor: [
      "Payment tracking",
      "Material order tracking",
      "Operational status monitoring",
    ],
    usedInProjects: [
      "Real Estate Management",
      "Amani Supplier",
      "HappyHomes CRM",
    ],
  },
  {
    name: "React Native",
    category: "Mobile",
    aliases: ["react native", "mobile app", "mobile"],
    explanation:
      "React Native is used by Nicholas for mobile workflows that need camera usage, site inspection, and typed app logic.",
    usedFor: [
      "Construction quality-control apps",
      "Photo verification",
      "On-site inspection workflows",
    ],
    usedInProjects: ["QC Mobile"],
  },
  {
    name: "Module Federation",
    category: "Architecture",
    aliases: ["module federation", "micro frontend", "micro-frontend", "microfrontends"],
    explanation:
      "Module Federation is used in Nicholas's enterprise frontend work to integrate independent modules into host applications.",
    usedFor: [
      "Enterprise internal modules",
      "Independent frontend deployment",
      "Shared operational UI patterns",
    ],
    usedInProjects: ["AP2T / ACMT / RTR"],
  },
  {
    name: "GCP",
    category: "Cloud & Data",
    aliases: ["gcp", "google cloud", "google cloud platform", "cloud"],
    explanation:
      "GCP appears across Nicholas's production work as the cloud environment for deploying and supporting backend/platform systems.",
    usedFor: [
      "Production deployment support",
      "Backend and data infrastructure",
      "Operational application hosting",
    ],
    usedInProjects: [
      "Real Estate Management",
      "HappyHomes CRM",
      "QC Mobile",
    ],
  },
];

export const projectTraining: ProjectTraining[] = [
  {
    name: "LioJastip",
    aliases: ["jastip", "jastip app", "jastip revamp", "lion parcel jastip"],
    summary:
      "A React, TypeScript and Vite revamp of LioJastip, Lion Parcel's order, billing and shipping app for jastip sellers. Estimated at about 4 months, the core revamp was delivered in about 3 weeks using agentic coding, AI utilization and deep code review, and LioJastip launched publicly at IMBEX 2026 (27-29 November 2026, JICC Senayan, Jakarta).",
    domain: "Jastip application frontend",
    responsibilities: [
      "Frontend engineer on the revamp in React and TypeScript, working with a team.",
      "Built the frontend for the AI chat-to-order flow (paste a WhatsApp chat, review and fix parsed items), order management v2, billing with down payment, installment and settlement, payment-status sync, thermal shipping-label preview and PDF export, map-based addresses and a WebView session mode.",
      "Building UI within the application's routing, server-state, and client-state patterns.",
    ],
    stackRole: [
      "React, TypeScript, and Vite for the frontend application and development tooling.",
      "TanStack Router and TanStack Query for routing and server-state handling; Zustand for client state.",
      "Tailwind CSS for styling and Vitest for unit-test tooling.",
    ],
    highlights: [
      "Delivered in about 3 weeks against a 4-month estimate and launched at IMBEX 2026. Nicholas did frontend work on the seller app and the buyer checkout, plus some backend work on the WhatsApp group service (NLP context expansion, configurable NLP endpoint, per-group AI rollout); he did not build the AI model itself.",
    ],
  },
  {
    name: "lionparcel.com & Sender Dashboard",
    aliases: [
      "Lion Parcel Public Website SSR",
      "sender dashboard",
      "sender-dashboard",
      "shipment flows",
      "midtrans",
      "lion parcel",
      "lionparcel",
      "lionparcel.com",
      "lion parcel ssr",
      "lion parcel nuxt",
      "public website ssr",
      "nuxt ssr",
      "news media coverage",
      "media coverage",
      "yellow.ai",
      "yellow ai",
      "recaptcha",
      "malaysia shipping rates",
      "customer chat widget",
    ],
    summary:
      "Lion Parcel sender-dashboard and website frontend work spanning Nuxt UI, selected-menu migration from a legacy Vue SPA to Nuxt SSR, existing shipment flows, and payment handling.",
    domain: "Logistics sender dashboard and customer-facing website",
    responsibilities: [
      "Built Nuxt sender-dashboard UI and contributed to migrating selected menus from the legacy Vue SPA to Nuxt SSR, not a completed full migration.",
      "Maintained existing SPA shipment flows and contributed to Midtrans payment integration and frontend payment handling.",
      "Implemented and refined SSR public content and localized i18n flows in the Nuxt 3/Vue 3 codebase.",
      "Contributed to Yellow.ai customer-chat integration and implemented reCAPTCHA loading regression fixes with focused local unit tests.",
      "Implemented responsive Malaysia shipping-rate UI and API-backed banner rendering, then checked desktop and mobile behavior in the browser.",
    ],
    stackRole: [
      "Vue SPA and Nuxt 3/Vue 3 for shipment flows, sender-dashboard UI, and SSR website pages.",
      "TypeScript, Pinia, and Nuxt i18n for typed UI state and localized content.",
      "Midtrans for payment integration; Yellow.ai, reCAPTCHA, and APIs for customer-support and website integrations.",
    ],
    highlights: [
      "The current work is supported by local unit tests and desktop/mobile browser checks without implying release status or business metrics.",
    ],
  },
  {
    name: "Real Estate Management",
    aliases: ["rem", "real estate management", "real estate", "developer operations"],
    summary:
      "A developer operations system that supports land acquisition, permits, construction progress, procurement, dashboards, and real-time status monitoring.",
    domain: "Real estate developer operations",
    responsibilities: [
      "Built typed frontend and backend flows for operational teams.",
      "Connected land, permit, construction, procurement, and dashboard workflows.",
      "Used SSE for status monitoring and operational updates.",
    ],
    stackRole: [
      "Next.js and TypeScript for the web application.",
      "Express.ts for API services.",
      "PostgreSQL for operational data.",
      "SSE for real-time updates.",
      "GCP for cloud-side delivery.",
    ],
    highlights: [
      "Designed around real daily operator workflows.",
      "Focused on reliable data flow and maintainable architecture.",
    ],
  },
  {
    name: "Amani Supplier",
    aliases: ["amani supplier", "supplier", "material management", "inventory"],
    summary:
      "An internal material management and admin platform for inventory, product catalog maintenance, contractor order tracking, and logistics visibility.",
    domain: "Construction procurement and supplier operations",
    responsibilities: [
      "Built admin flows for product catalog and construction material inventory.",
      "Tracked contractor material orders in real time.",
      "Improved logistics visibility for procurement and construction teams.",
    ],
    stackRole: [
      "Next.js and TypeScript for the admin interface.",
      "NestJS for structured backend services.",
      "PostgreSQL for product, inventory, and order data.",
      "Material UI for admin-heavy interface work.",
      "SSE for contractor order tracking.",
    ],
    highlights: [
      "Centralized material visibility across teams.",
      "Reduced coordination friction between procurement and construction operations.",
    ],
  },
  {
    name: "Amani Contractor",
    aliases: ["amani contractor", "contractor", "construction commerce", "xendit"],
    summary:
      "A contractor-facing material commerce flow connected to supplier inventory, real-time material tracking, backend services, and payment integration.",
    domain: "Construction material commerce",
    responsibilities: [
      "Built contractor purchasing flows.",
      "Connected contractor orders to supplier inventory.",
      "Integrated payment handling through Xendit.",
    ],
    stackRole: [
      "Next.js for the contractor-facing interface.",
      "Golang and Gin for backend APIs.",
      "PostgreSQL for orders, product, and transaction data.",
      "Material UI for consistent application UI.",
      "Xendit for payment integration.",
    ],
    highlights: [
      "Commerce flow tied directly into construction material operations.",
      "Backend architecture focused on clean service boundaries.",
    ],
  },
  {
    name: "HappyHomes CRM",
    aliases: ["happyhomes", "happyhomes crm", "payment tracking", "property sales crm"],
    summary:
      "A property sales CRM for order management, customer tracking, transaction dashboards, and real-time payment tracking.",
    domain: "Property sales operations",
    responsibilities: [
      "Built CRM flows for property sales operations.",
      "Implemented order, customer, transaction, and dashboard views.",
      "Added real-time payment tracking to reduce conflicting sales operations.",
    ],
    stackRole: [
      "React for CRM interface work.",
      "Express for backend APIs.",
      "TanStack Query for frontend data synchronization.",
      "SSE for payment tracking.",
      "PocketBase and PostgreSQL for data workflows.",
      "GCP for production support.",
    ],
    highlights: [
      "Real-time payment tracking was central to avoiding operational conflicts.",
      "Dashboard work focused on clear sales and transaction visibility.",
    ],
  },
  {
    name: "QC Mobile",
    aliases: ["qc", "qc mobile", "inspection", "quality control", "mobile qc"],
    summary:
      "A React Native inspection app for construction quality checks, photo verification, camera workflows, and backend inspection processing.",
    domain: "Construction site quality control",
    responsibilities: [
      "Built mobile inspection workflows for on-site quality checks.",
      "Handled photo verification and camera-based flows.",
      "Connected mobile inspection data to backend services.",
    ],
    stackRole: [
      "React Native and TypeScript for the mobile app.",
      "Express for backend services.",
      "PostgreSQL for inspection data.",
      "GCP for backend/cloud support.",
    ],
    highlights: [
      "Designed for field usage, not just back-office users.",
      "Focused on practical capture and verification workflows.",
    ],
  },
  {
    name: "Marketa Chat",
    aliases: ["marketa", "marketa chat", "chat crm", "whatsapp crm"],
    summary:
      "A CRM communication platform for chat-based lead tracking, customer profiling, push notifications, and WhatsApp API communication.",
    domain: "Property sales and customer-support communication",
    responsibilities: [
      "Built chat-based lead tracking and customer profiling workflows.",
      "Integrated WhatsApp API communication.",
      "Added Firebase Cloud Messaging for push notifications.",
      "Converted the web app into cross-platform mobile delivery with CapacitorJS.",
    ],
    stackRole: [
      "Vue 2 for the CRM web interface.",
      "Express and PostgreSQL for backend/data workflows.",
      "Socket for chat-style real-time communication.",
      "Firebase Cloud Messaging for notifications.",
      "CapacitorJS for mobile delivery.",
    ],
    highlights: [
      "Connected CRM workflow directly with chat and WhatsApp communication.",
      "Covered both web and mobile delivery paths.",
    ],
  },
  {
    name: "AP2T / ACMT / RTR",
    aliases: ["ap2t", "acmt", "rtr", "enterprise modules", "pln", "micro frontend"],
    summary:
      "Enterprise internal modules for CRM, metering, route-base meter, and reporting, integrated into host applications through micro-frontend architecture.",
    domain: "Enterprise internal operations",
    responsibilities: [
      "Modernized internal CRM, metering, route management, and reporting modules.",
      "Integrated modules into host apps through micro-frontend architecture.",
      "Worked with reusable UI patterns for enterprise frontend teams.",
    ],
    stackRole: [
      "Vue 3 and Vite for modern frontend delivery.",
      "TypeScript for safer module development.",
      "Tailwind and Ant Design Vue for UI implementation.",
      "Module Federation for micro-frontend integration.",
      "REST API and JWT for backend integration and auth.",
    ],
    highlights: [
      "Enterprise-facing work with operational users.",
      "Micro-frontend architecture is a key differentiator in this project.",
    ],
  },
];

export const assistantTrainingRules = [
  "For tech stack questions, explain the technology, how Nicholas used it, and which project examples prove the experience.",
  "For project questions, prioritize the projects shown on the website and explain domain, responsibility, stack role, and practical impact.",
  "If a visitor asks for a comparison, compare using project evidence instead of generic opinions.",
  "If the answer is not supported by portfolio data, say the portfolio does not include that detail and suggest contacting Nicholas.",
  "Do not infer deployment, release status, ownership, performance or SEO impact, or traffic and conversion metrics from implementation or test evidence.",
  "Nicholas's official Lion Parcel title is Frontend Engineer. Describe selected-menu migration as partial. The LioJastip revamp launched at IMBEX 2026 and was delivered in about 3 weeks against a 4-month estimate; describe Nicholas as a frontend engineer on a team who also contributed some backend work, and do not claim he built or owns the AI model. Personal projects (Motor Care, PocketFlow, TugasHub) are personal MVPs, not company products.",
  "Keep tone concise, practical, and recruiter-friendly.",
];
