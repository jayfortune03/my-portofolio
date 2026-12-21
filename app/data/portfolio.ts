export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  signal: string;
  body: string;
};

export type ProjectCategory = "Frontend" | "Full stack" | "Mobile";

export type ProjectContext = "Work" | "Freelance" | "Personal MVP";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  name: string;
  company: string;
  period: string;
  role: string;
  type: string;
  category: ProjectCategory;
  context: ProjectContext;
  featured?: boolean;
  live?: ProjectLink;
  description: string;
  problem?: string;
  contributions: string[];
  outcomes?: string[];
  stack: string[];
  flow?: string[];
  sources?: ProjectLink[];
};

export type StackGroup = {
  label: string;
  items: string[];
};

export type Achievement = {
  year: string;
  title: string;
  description: string;
  contribution: string;
};

export type JourneyStop = {
  id: string;
  year: string;
  title: string;
  org: string;
  kind: "role" | "milestone";
  summary: string;
  points: string[];
  tech: string[];
  projectSlug?: string;
};

export type WorkStep = {
  title: string;
  body: string;
  tools: string[];
};

export const site = {
  name: "Nicholas Fortune",
  title: "Nicholas Fortune | Full Stack Engineer · builds with AI coding agents",
  headline: "Full Stack Engineer · builds with AI coding agents",
  availability: "Open to remote, hybrid and onsite roles.",
  description:
    "Nicholas Fortune, full stack engineer in Tangerang, Indonesia, currently a frontend engineer at Lion Parcel. Builds with AI coding agents and reviews every line. Worked on the LioJastip rebuild, live at IMBEX 2026. Open to remote, hybrid and onsite roles.",
  location: "Tangerang, Indonesia",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "How I work", href: "#how-i-work" },
  { label: "Contact", href: "#contact" },
] as const;

export const experiences: Experience[] = [
  {
    id: "lion-parcel",
    role: "Frontend Engineer",
    company: "Lion Parcel",
    period: "Jun 2026 - Present",
    signal: "LioJastip, lionparcel.com, sender dashboard",
    body: "Worked on the LioJastip rebuild (seller app and buyer checkout) before its IMBEX 2026 launch. Day to day I work on lionparcel.com and the sender dashboard: checkout, payments, shipment and payment history, claims and the Malaysia site. Most tickets go through a coding agent first and a line-by-line review after.",
  },
  {
    id: "pln-icon-plus",
    role: "Frontend Developer",
    company: "PLN Icon Plus",
    period: "Oct 2025 - Jun 2026",
    signal: "Enterprise micro-frontends",
    body: "Rebuilt internal CRM (AP2T), meter reading and route (ACMT) and financial reporting (RTR) screens as Vue 3 micro-frontends loaded into a host app with Module Federation.",
  },
  {
    id: "amani",
    role: "Lead Fullstack Engineer",
    company: "Amani Group Indonesia",
    period: "Sep 2024 - Sep 2025",
    signal: "Real estate and construction platforms",
    body: "Led the team behind the real estate management system, the partner sales app, and the supplier and contractor apps for construction materials. Next.js on the front, Express, NestJS and Go on the back, PostgreSQL and GCP underneath.",
  },
  {
    id: "happyhomes",
    role: "Lead Fullstack Engineer",
    company: "HappyHomes",
    period: "Sep 2023 - Sep 2024",
    signal: "Property CRM and QC app",
    body: "Led the property sales CRM (React, Express, live payment status over SSE) and maintained the React Native app site inspectors used for quality checks.",
  },
  {
    id: "marketa",
    role: "Fullstack Engineer",
    company: "Marketa Technology Indonesia",
    period: "Jun 2022 - Sep 2023",
    signal: "Chat CRM on web and mobile",
    body: "Built a chat CRM for property sales and support teams in Vue 2 and Express, with WhatsApp messaging, push notifications, and mobile and desktop builds through CapacitorJS and Electron.",
  },
  {
    id: "gwc",
    role: "Frontend Engineer",
    company: "Growth and Wealth Capital",
    period: "Sep 2021 - Jun 2022",
    signal: "First production CRM",
    body: "My first job after Hacktiv8: Vue 2 CRM screens for a sales team, wired to a third-party WhatsApp API.",
  },
];

export const projects: Project[] = [
  {
    slug: "liojastip",
    context: "Work",
    live: { label: "lionparcel.com/liojastip", href: "https://lionparcel.com/liojastip" },
    name: "LioJastip",
    company: "Lion Parcel",
    period: "2026",
    role: "Frontend Engineer",
    type: "Order, billing and shipping app for jastip sellers",
    category: "Frontend",
    featured: true,
    description:
      "LioJastip lets jastip (personal shopper) sellers run their orders in one place. Orders arrive in WhatsApp groups, and the app turns them into invoices, payment tracking and Lion Parcel shipping labels. I worked on the React rebuild of the seller app and on the buyer checkout.",
    problem:
      "Before LioJastip, many sellers kept orders in chat threads or Excel and checked every transfer by hand. One seller quoted in the launch coverage used to start shipping on day seven or eight, and now starts on day six.",
    contributions: [
      "The paste-a-chat order flow. A seller pastes a WhatsApp conversation, checks the items the AI picked out, and fixes names or prices before saving.",
      "Order management v2: a table on desktop, a separate layout on mobile, filters, bulk actions, and an order detail page that replaced the old expanding rows.",
      "Billing with down payments, installments and settlement, including insurance rules, shipping adjustments and the seller's jastip fee.",
      "The buyer checkout. Buyers open an order link, fill in their address, pick a courier and insurance, and pay, in installments if the seller allows it.",
      "Thermal label preview with zoom and PDF export, and label printing for a batch of orders.",
      "Some backend work on the service that reads WhatsApp groups: NLP context expansion, a configurable NLP endpoint, and turning AI parsing on per group.",
      "Session handling so the same web app also runs inside the Lion Parcel mobile app through a WebView.",
    ],
    outcomes: [
      "Estimated at four months. The core rebuild shipped in about three weeks.",
      "Launched at IMBEX 2026 in Jakarta (27 to 29 November), where Lion Parcel demoed LioJastip at its booth.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "TanStack Router",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
      "Vitest",
      "Google Maps",
      "jsPDF",
      "Node.js",
    ],
    flow: [
      "Orders posted in a WhatsApp group",
      "AI parses the chat, the seller checks it",
      "Invoice: down payment, installments, settlement",
      "Buyer pays through the checkout link",
      "Thermal label and Lion Parcel pickup",
    ],
    sources: [
      { label: "LioJastip product page", href: "https://lionparcel.com/liojastip" },
      {
        label: "Lion Parcel at IMBEX 2026",
        href: "https://lionparcel.com/info-seller/lion-parcel-di-imbex-2026",
      },
      {
        label: "Launch coverage on investor.id",
        href: "https://investor.id/business/463827/bisnis-jastip-terus-berkembang-lion-parcel-ambil-peluang",
      },
    ],
  },
  {
    slug: "lion-parcel-website",
    context: "Work",
    live: { label: "lionparcel.com", href: "https://lionparcel.com" },
    name: "lionparcel.com & Sender Dashboard",
    company: "Lion Parcel",
    period: "Jun 2026 - Present",
    role: "Frontend Engineer",
    type: "Public logistics website and sender dashboard",
    category: "Frontend",
    featured: true,
    description:
      "The public Lion Parcel site and the dashboard senders use to book and pay for shipments. Part of it is a legacy Vue 2 app and part is Nuxt 3 with SSR. Most of my tickets land in checkout and payments.",
    problem:
      "The site is two apps in one repository, a Vue 2 SPA and a Nuxt 3 SSR app, with feature flags deciding which one a visitor gets. A checkout change has to behave in both and cannot break orders people are placing that day.",
    contributions: [
      "Checkout and payment: pickup fees shown on their own line, voucher-adjusted totals, a courier tip that survives a refresh, and a clear error when the chosen pickup slot is gone.",
      "Payment history and invoices in the sender dashboard, plus shipment history and claims.",
      "Shipping rates and tracking, including the Malaysia site: local copy, i18n keys, default routes and weights, and an FAQ filtered by country.",
      "Moving selected menus from the Vue SPA to Nuxt SSR, one menu at a time.",
      "Live chat, login and reCAPTCHA fixes, and mobile performance work on landing-page banners.",
    ],
    outcomes: [
      "I work ticket by ticket from Jira acceptance criteria, and each change goes to QA with smoke-test steps.",
    ],
    stack: ["Nuxt 3", "Vue 3", "Vue 2", "TypeScript", "Pinia", "Nuxt i18n", "Tailwind CSS", "Midtrans", "Unleash flags", "Vitest"],
    flow: [
      "Check rates on lionparcel.com",
      "Book a shipment in the sender dashboard",
      "Pay with Midtrans, vouchers and tips applied",
      "Track it, or file a claim",
    ],
    sources: [{ label: "lionparcel.com", href: "https://lionparcel.com" }],
  },
  {
    slug: "real-estate-management",
    context: "Work",
    name: "Real Estate Management",
    company: "Amani Group Indonesia",
    period: "2024 - 2025",
    role: "Lead Fullstack Engineer",
    type: "Operations system for a property developer",
    category: "Full stack",
    description:
      "One system for a property developer's land acquisition, permits and housing licenses, construction progress per estate, and contractor procurement. Each module opens on an overview dashboard.",
    contributions: [
      "Led the build end to end, on a fully typed stack: Next.js and Express in TypeScript.",
      "Modules for land acquisition, permit and license tracking, construction progress and procurement.",
      "Live status updates and session checks over Server-Sent Events.",
    ],
    stack: ["Next.js", "Express", "TypeScript", "TanStack Query", "PostgreSQL", "SSE", "Material UI", "GCP"],
  },
  {
    slug: "amani-sales-agent",
    context: "Work",
    name: "Amani Sales Agent",
    company: "Amani Group Indonesia",
    period: "Oct 2024 - Dec 2024",
    role: "Lead Fullstack Engineer",
    type: "Partner sales registration app",
    category: "Full stack",
    description:
      "A web app for signing up and managing the partner agents who sell Amani's properties, used on phones as much as on desktop.",
    contributions: [
      "Registration and management of partner sales agents, with validation on every submission.",
      "Go backend with Gin, split into repository, use case and controller layers.",
      "Responsive Next.js frontend.",
    ],
    stack: ["Next.js", "TypeScript", "Golang", "Gin", "PostgreSQL", "GCP"],
  },
  {
    slug: "amani-supplier",
    context: "Work",
    name: "Amani Supplier",
    company: "Amani Group Indonesia",
    period: "Mar 2024 - May 2024",
    role: "Lead Fullstack Engineer",
    type: "Material inventory and admin platform",
    category: "Full stack",
    description:
      "The admin side of Amani's construction material supply: the product catalog contractors order from, stock, and live tracking of contractor orders.",
    contributions: [
      "Admin tools for uploading and maintaining the material catalog.",
      "Live tracking of contractor orders over SSE, with one view of material logistics.",
      "Next.js frontend and NestJS backend.",
    ],
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "SSE", "Material UI"],
  },
  {
    slug: "amani-contractor",
    context: "Work",
    name: "Amani Contractor",
    company: "Amani Group Indonesia",
    period: "Jun 2024 - Sep 2024",
    role: "Lead Fullstack Engineer",
    type: "Material ordering for contractors",
    category: "Full stack",
    description:
      "A shop-style app where contractors order construction materials straight from the Amani Supplier catalog and pay through Xendit, often from the site on a phone.",
    contributions: [
      "Ordering flow connected to supplier stock.",
      "Go and Gin backend with repository, use case and controller layers.",
      "Xendit payments and mobile-friendly order tracking.",
    ],
    stack: ["Next.js", "Golang", "Gin", "PostgreSQL", "Xendit"],
  },
  {
    slug: "happyhomes-crm",
    context: "Work",
    name: "HappyHomes CRM",
    company: "HappyHomes",
    period: "2023 - 2024",
    role: "Lead Fullstack Engineer",
    type: "Property sales CRM",
    category: "Full stack",
    description:
      "The CRM HappyHomes' sales team used for house bookings, customers and payments. Payment status updates live, so two agents never act on stale data for the same booking.",
    contributions: [
      "Order management for house bookings and customer tracking.",
      "Live payment tracking over Server-Sent Events.",
      "Dashboards for sales progress, customer activity and transaction history.",
    ],
    stack: ["React", "Express", "TanStack Query", "SSE", "PostgreSQL", "PocketBase", "GCP"],
  },
  {
    slug: "qc-mobile",
    context: "Work",
    name: "QC Mobile",
    company: "HappyHomes",
    period: "2023 - 2024",
    role: "Lead Fullstack Engineer",
    type: "On-site inspection app",
    category: "Mobile",
    description:
      "A React Native app inspectors used on site to check house construction and attach photos as proof. I maintained and extended it, on both the app and its Express API.",
    contributions: [
      "Camera and photo verification screens in React Native.",
      "Express endpoints that store inspection results and images.",
      "Deployment and storage on GCP.",
    ],
    stack: ["React Native", "TypeScript", "Express", "PostgreSQL", "GCP"],
  },
  {
    slug: "marketa-chat",
    context: "Work",
    name: "Marketa Chat",
    company: "Marketa Technology Indonesia",
    period: "2022 - 2023",
    role: "Fullstack Engineer",
    type: "Chat CRM for property sales",
    category: "Full stack",
    description:
      "A CRM built around chat. Sales and support teams talk to leads over WhatsApp from inside the app and keep the customer profile next to the conversation.",
    contributions: [
      "Frontend and backend architecture in Vue 2 and Express.",
      "WhatsApp API integration and push notifications through Firebase Cloud Messaging.",
      "Mobile and desktop builds from the same web app with CapacitorJS and Electron.",
    ],
    stack: ["Vue 2", "Express", "Socket", "Firebase", "CapacitorJS", "Electron", "PostgreSQL"],
  },
  {
    slug: "pln-micro-frontends",
    context: "Work",
    name: "AP2T, ACMT and RTR",
    company: "PLN Icon Plus",
    period: "2025 - 2026",
    role: "Frontend Developer",
    type: "Internal CRM, metering and reporting modules",
    category: "Frontend",
    description:
      "Three internal systems rebuilt as Vue 3 micro-frontends: AP2T for customer relations, ACMT for meter reading and route-based meter data, and RTR for financial ledgers and reports.",
    contributions: [
      "Modules loaded into a host app with Module Federation, so each can ship on its own.",
      "Authenticated API calls and image fetching with bearer tokens, plus blob URL cleanup for media-heavy screens.",
      "Data tables and charts for the financial reporting screens.",
    ],
    stack: ["Vue 3", "TypeScript", "Vite", "Module Federation", "Tailwind", "Ant Design Vue", "JWT"],
  },
  {
    slug: "lion-parcel-articles",
    context: "Work",
    name: "Article categories, likes and comments",
    company: "Lion Parcel",
    period: "Aug 2026 - Dec 2026",
    role: "Frontend Engineer",
    type: "Feature across the internal CMS, Go API and website",
    category: "Full stack",
    description:
      "Lion Parcel publishes articles, events and tips on its website, managed from an internal CMS. I built categories, likes and comments for them end to end: the CMS screens, the Go API, and the database migrations.",
    contributions: [
      "CMS: list, create and edit article categories, assign a category to each article, and switch likes and comments on or off per article.",
      "CMS: a moderation screen for comments, plus fixes to author management (language labels, search that cancels stale requests when paging).",
      "Go API: public endpoints for likes and paginated comments, comment submission for signed-in customers behind a new customer-token middleware, and moderation endpoints.",
      "Go API: category validation and filtering, and the SQL migrations behind all of it, ordered so they run cleanly on release.",
    ],
    stack: ["Vue", "Go", "PostgreSQL", "REST API", "JWT", "Clean Architecture"],
  },
  {
    slug: "tumbuh",
    context: "Freelance",
    live: { label: "tumbuh.coorvo.com", href: "https://tumbuh.coorvo.com/id" },
    name: "Tumbuh",
    company: "PT Coorvo (freelance)",
    period: "Jun 2026 - Jul 2026",
    role: "Frontend contributor",
    type: "Professional network",
    category: "Frontend",
    description:
      "Tumbuh is a professional network: profiles, posts, connections, jobs and freelance work, in Indonesian and English. I contributed frontend features to the Next.js app as a freelancer.",
    contributions: [
      "Route-based language switching with next-intl, so /id and /en serve the whole UI in that language, with a localized 404 and no doubled locale after login.",
      "Links and hashtags inside posts: URLs become safe links, and hashtags open a search on the explore page in the right language.",
      "Visibility options when creating a post.",
      "Smaller fixes from PR review, such as the profile hover badge layout and comments in closed threads.",
    ],
    stack: ["Next.js 15", "TypeScript", "next-intl", "Tailwind CSS", "Radix UI", "React Hook Form", "Zod", "Bun", "Vitest", "Playwright"],
    sources: [{ label: "tumbuh.coorvo.com", href: "https://tumbuh.coorvo.com/id" }],
  },
  {
    slug: "motor-care",
    context: "Personal MVP",
    name: "Motor Care",
    company: "Personal project",
    period: "2026",
    role: "Solo developer",
    type: "Motorbike maintenance app with its own API",
    category: "Mobile",
    description:
      "A personal Android app that works like a health dashboard for a motorbike: log the odometer, see which service is due, and get a reminder before it is late. Data stays on the phone; a small API handles accounts.",
    contributions: [
      "Garage with several bikes, odometer history and an accent color per bike.",
      "Maintenance schedules by distance, time or both, with statuses from fine to overdue, and service history.",
      "Local notifications and sync to the phone's calendar, without losing reminders when permissions are denied.",
      "A generic 3D bike preview that only loads when opened.",
      "Separate NestJS API with Prisma and PostgreSQL for register, login and refresh tokens.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Zustand", "MMKV", "React Native Paper", "NestJS", "Prisma", "PostgreSQL"],
  },
  {
    slug: "pocketflow",
    context: "Personal MVP",
    name: "PocketFlow",
    company: "Personal project",
    period: "2026",
    role: "Solo developer",
    type: "Local-first finance tracker",
    category: "Mobile",
    description:
      "A personal finance tracker for Rupiah accounts that runs on Android, iOS and the web. Everything stays on the device: no login and no bank credentials.",
    contributions: [
      "Accounts, transactions with search and filters, bills by due date, and monthly insights.",
      "JSON backup with a preview before restoring, and CSV export.",
      "Two Android build variants; the experimental one can read bank notifications, only after the user opts in.",
    ],
    stack: ["Expo", "Expo Router", "React Native", "TypeScript", "AsyncStorage", "Bun"],
  },
  {
    slug: "tugashub",
    context: "Personal MVP",
    name: "TugasHub",
    company: "Personal project",
    period: "2026",
    role: "Solo developer",
    type: "Duty scheduling for a place of worship",
    category: "Full stack",
    description:
      "A tool I built for my own community to plan who does which volunteer duty each week. It started as a script and grew into one workspace that runs in the browser, on desktop and on Android.",
    contributions: [
      "Rotation suggestions read straight from the existing Excel workbook. The file is processed in the browser and never uploaded or changed.",
      "Group and area assignment, an assignment slip editor, ready-to-copy reminder messages and a QR code generator.",
      "A map editor with place search, Google Maps pins and area boundaries, exported as a two-page PDF.",
      "One Next.js codebase shipped as a website, an Electron desktop app and an Android APK through Capacitor.",
      "Backend on Hono, Bun and Prisma with JWT sign-in and per-menu permissions.",
    ],
    stack: ["Next.js", "TypeScript", "Electron", "Capacitor", "Hono", "Bun", "Prisma", "PostgreSQL", "Google Maps"],
  },
];

export const journeyStops: JourneyStop[] = [
  {
    id: "gwc",
    year: "2021",
    title: "First job, first CRM",
    org: "Growth and Wealth Capital",
    kind: "role",
    summary: "Straight out of the Hacktiv8 bootcamp, building Vue 2 CRM screens for a sales team.",
    points: ["Vuex and Vuetify screens", "WhatsApp API for sales messages"],
    tech: ["Vue 2", "Vuex", "Vuetify", "Tailwind"],
  },
  {
    id: "marketa",
    year: "2022",
    title: "Chat CRM, web to mobile",
    org: "Marketa Technology Indonesia",
    kind: "role",
    summary: "First full-stack role. Express APIs, a Vue app, and the same app packaged for phones and desktop.",
    points: ["Lead tracking inside chat", "Push notifications", "CapacitorJS and Electron builds"],
    tech: ["Vue 2", "Express", "Socket", "Firebase", "PostgreSQL"],
    projectSlug: "marketa-chat",
  },
  {
    id: "happyhomes",
    year: "2023",
    title: "Leading a team",
    org: "HappyHomes",
    kind: "role",
    summary: "First lead role: the property sales CRM and the site inspection app.",
    points: ["Live payment status over SSE", "React Native QC app", "Sales dashboards"],
    tech: ["React", "React Native", "Express", "SSE", "PostgreSQL"],
    projectSlug: "happyhomes-crm",
  },
  {
    id: "amani",
    year: "2024",
    title: "Real estate and construction",
    org: "Amani Group Indonesia",
    kind: "role",
    summary: "Four apps for one developer: operations, partner sales, material supply and contractor ordering.",
    points: ["REM platform", "Supplier and contractor apps", "Go services and Xendit"],
    tech: ["Next.js", "NestJS", "Golang", "PostgreSQL", "GCP"],
    projectSlug: "real-estate-management",
  },
  {
    id: "pln",
    year: "2025",
    title: "Enterprise micro-frontends",
    org: "PLN Icon Plus",
    kind: "role",
    summary: "Vue 3 modules for CRM, metering and reporting, plugged into one host app.",
    points: ["Module Federation", "Shared UI patterns across teams"],
    tech: ["Vue 3", "Vite", "Module Federation"],
    projectSlug: "pln-micro-frontends",
  },
  {
    id: "lion-parcel",
    year: "2026",
    title: "Logistics at Lion Parcel",
    org: "Lion Parcel",
    kind: "role",
    summary: "lionparcel.com and the sender dashboard, worked ticket by ticket with coding agents.",
    points: ["Checkout and payments", "Malaysia site", "Vue SPA to Nuxt SSR"],
    tech: ["Nuxt 3", "Vue 3", "TypeScript", "Midtrans"],
    projectSlug: "lion-parcel-website",
  },
  {
    id: "imbex",
    year: "Nov 2026",
    title: "LioJastip goes live at IMBEX",
    org: "Lion Parcel",
    kind: "milestone",
    summary: "Four months on the plan, about three weeks in practice. LioJastip launches at IMBEX 2026 in Jakarta.",
    points: ["Paste-a-chat orders", "Installments and payment sync", "Buyer checkout and labels"],
    tech: ["React", "TypeScript", "TanStack", "Zustand"],
    projectSlug: "liojastip",
  },
];

export const workSteps: WorkStep[] = [
  {
    title: "Jira before the editor",
    body: "I read the story, the acceptance criteria and the Figma first, and ask the PM when a criterion can be read two ways.",
    tools: ["Jira", "Atlassian MCP", "Figma"],
  },
  {
    title: "Find every place the change lands",
    body: "GitNexus and Serena show the callers and flows a change touches. With a Vue SPA and a Nuxt app side by side, that is how I avoid fixing one and breaking the other.",
    tools: ["GitNexus", "Serena"],
  },
  {
    title: "Let the agent write the first draft",
    body: "Codex, OpenCode or Claude writes the first version and the tests. I keep it inside the ticket and delete anything it adds on its own.",
    tools: ["Codex", "OpenCode", "Claude", "ponytail"],
  },
  {
    title: "Review it like a stranger's PR",
    body: "I read the diff line by line, run the unit tests, and click through it on desktop and on a phone.",
    tools: ["Vitest", "Browser checks", "Code review"],
  },
  {
    title: "Give QA something to follow",
    body: "Each change goes out with the acceptance criteria mapped to what changed and smoke-test steps QA can run.",
    tools: ["AC traceability", "Smoke tests"],
  },
];

export const stackGroups: StackGroup[] = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "Nuxt 3", "Vue.js", "TypeScript", "Tailwind", "TanStack Router", "TanStack Query", "Zustand", "Pinia", "React Hook Form", "Zod", "Vite"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "NestJS", "Golang", "Gin", "REST API", "Server-Sent Events"],
  },
  {
    label: "Mobile",
    items: ["React Native", "CapacitorJS", "Electron", "Firebase Cloud Messaging"],
  },
  {
    label: "Data and cloud",
    items: ["PostgreSQL", "PocketBase", "GCP", "Docker", "Midtrans", "Xendit", "JWT", "OAuth"],
  },
  {
    label: "Quality",
    items: ["Vitest", "Jest", "Cypress", "ESLint", "Lighthouse"],
  },
  {
    label: "Agentic workflow",
    items: ["Codex", "OpenCode", "Claude", "GitNexus", "Serena", "MCP", "Jira"],
  },
];

export const achievements: Achievement[] = [
  {
    year: "2026",
    title: "LioJastip rebuild launched at IMBEX 2026",
    description:
      "Frontend work on the React rebuild of LioJastip (seller app and buyer checkout). Estimated at four months, the core shipped in about three weeks and launched at IMBEX 2026 (27 to 29 November, JICC Senayan).",
    contribution:
      "Paste-a-chat order flow, order management v2, billing with down payments and installments, buyer checkout, payment sync and thermal labels, built with coding agents and line-by-line review.",
  },
  {
    year: "2026 - Present",
    title: "lionparcel.com and sender dashboard",
    description: "Frontend work on the public site and sender dashboard, split between a Vue 2 SPA and Nuxt 3 SSR.",
    contribution:
      "Checkout and payments, payment history, claims, the Malaysia site and selected-menu SSR migration, delivered against Jira acceptance criteria.",
  },
  {
    year: "2025",
    title: "PocketBase to PostgreSQL migration",
    description: "Moved operational CRM data from PocketBase to PostgreSQL through an ETL pipeline.",
    contribution: "Designed the mapping and transformation, validated migrated records and reconciled relationships.",
  },
  {
    year: "2025 - 2026",
    title: "Micro-frontends at PLN Icon Plus",
    description: "CRM, metering and reporting rebuilt as Vue 3 modules loaded through Module Federation.",
    contribution: "Built the modules and the shared UI and API patterns they use.",
  },
  {
    year: "2023 - 2025",
    title: "Leading teams",
    description: "Lead engineer on CRM, real estate, supplier, contractor and mobile QC products.",
    contribution: "Set technical direction, reviewed code, coordinated frontend and backend work and mentored junior developers.",
  },
];

export const certification = {
  name: "Full Stack JavaScript Immersive",
  issuer: "Hacktiv8",
  period: "Jun 2021 - Sep 2021",
  summary: "The full-time bootcamp where I started. Three months later I had my first frontend job.",
};

export const cvFiles = {
  pdf: "/cv/nicholas-fortune-cv.pdf",
  certificate: "/certificates/hacktiv8-full-stack-javascript-immersive.pdf",
};

export const profileLinks = {
  email: "mailto:nfortune03@gmail.com",
  github: "https://github.com/jayfortune03",
  linkedin: "https://www.linkedin.com/in/nicholas-fortune/",
  whatsapp: "https://wa.me/6287741029000",
};

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
