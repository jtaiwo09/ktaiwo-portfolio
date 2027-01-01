import type { CaseStudy } from "@/types";

/**
 * Detailed case studies. The `featured` ones render as full expandable studies;
 * all of them appear in the Work grid.
 *
 * Copy is qualitative and truthful - add confirmed numbers to the `results`
 * strings where you have them. Add a real screenshot by dropping a file in
 * /public/images and setting `image: "/images/<file>"` on the project.
 */
export const projects: CaseStudy[] = [
  {
    slug: "gosource",
    name: "GoSource",
    category: "B2B · Procurement & Supply Chain",
    industry: "B2B / Procurement & Supply Chain",
    targetUsers: "Food businesses, procurement teams, and their suppliers",
    businessGoals:
      "Streamline sourcing, ordering, and inventory so operations teams move faster with end-to-end visibility.",
    image: "/images/gosource.png",
    tagline:
      "B2B procurement platform that streamlines ordering, suppliers, and inventory for food businesses.",
    liveUrl: "https://dashboard.gosource.app/market",
    repoUrl: "https://github.com/ipcafrica/gosource-admin-v2",
    period: "2025 to Present",
    role: "Senior Frontend Engineer",
    featured: true,
    overview:
      "GoSource is IPC's tech-driven procurement platform that helps food businesses run sourcing, storage, and delivery in one place, connecting buyers with suppliers and giving operations teams real-time visibility.",
    problem:
      "The existing app had grown organically and was holding the business back: dated UX, fragmented workflows, and an architecture that made new B2B features slow and risky to ship.",
    solution: [
      "Led a complete redesign and rebuild, rethinking information architecture and core workflows around how procurement teams actually work.",
      "Architected a scalable, maintainable frontend foundation with clear module and state boundaries.",
      "Built supplier management, real-time inventory tracking, and streamlined order-processing flows.",
      "Worked directly with product and design to keep technical decisions aligned with business goals.",
    ],
    challenges: [
      "Modeling complex, multi-party procurement workflows without overwhelming the user.",
      "Keeping inventory and order state consistent and responsive across data-heavy views.",
      "Designing for long-term growth so new B2B features could be added without regressions.",
    ],
    results: [
      "Modernized UX that measurably improved user satisfaction and engagement.",
      "A frontend architecture that measurably shortened time-to-ship for new features.",
      "Faster, smoother data-heavy dashboards through targeted rendering and loading optimizations.",
    ],
    takeaways: [
      "Redesigns succeed when they start from real workflows, not screens.",
      "Investing early in module and state boundaries pays compounding dividends in B2B products.",
    ],
    stack: ["Vue.js", "Nuxt.js", "TypeScript", "Pinia", "Tailwind CSS"],
    architecture: [
      {
        label: "Nuxt (Vue 3) Web App",
        note: "SSR + SPA · Pinia state · Tailwind UI",
      },
      { label: "REST API Layer", note: "Auth, orders, suppliers, inventory" },
      {
        label: "Backend Services",
        note: "Procurement & order-processing logic",
      },
      { label: "Database", note: "Orders, suppliers, inventory records" },
    ],
  },
  {
    slug: "relay-pilot",
    name: "Relay Pilot",
    category: "Logistics · Real-Time Delivery",
    industry: "Logistics & Delivery",
    targetUsers: "Logistics companies, riders, and business shippers",
    businessGoals:
      "Coordinate live deliveries with real-time tracking and communication across every party.",
    image: "/images/relay-pilot.png",
    tagline:
      "Real-time logistics platform coordinating companies, riders, and businesses with live tracking and messaging.",
    liveUrl: "https://app.relaypilot.com/create-account",
    repoUrl: "https://github.com/ipcafrica/relay-frontend",
    period: "2025 to Present",
    role: "Senior Frontend Engineer",
    featured: true,
    overview:
      "Relay Pilot coordinates deliveries across logistics companies, riders, and businesses, with real-time trip tracking, role-based dashboards, and an in-app messaging experience built for the field.",
    problem:
      "Coordinating live deliveries means many actors acting on the same constantly-changing data. The product needed real-time communication and tracking that stayed fast and reliable on mobile networks.",
    solution: [
      "Built a real-time messaging system: chat, typing indicators, unread counts, and notifications.",
      "Implemented secure file uploads using presigned URLs with a confirmation flow.",
      "Designed role-based dashboards tailored to riders and logistics teams.",
      "Integrated real-time trip tracking and delivery monitoring.",
      "Crafted a mobile-first chat experience optimized for on-the-go use.",
    ],
    challenges: [
      "Keeping real-time UI consistent (unread counts, presence) without excessive re-renders.",
      "Designing a chat experience that stays usable on constrained mobile connections.",
      "Handling secure media uploads without blocking the user.",
    ],
    results: [
      "A responsive real-time experience across riders, companies, and businesses.",
      "Efficient state management and lazy loading kept the app fast under live data.",
      "Secure, resilient upload flow for delivery proof and documents.",
    ],
    takeaways: [
      "Real-time UX lives or dies on state design: model it deliberately, not incidentally.",
      "Mobile-first isn't a viewport; it's an assumption about network and attention.",
    ],
    stack: ["Next.js", "TypeScript", "WebSockets", "Tailwind CSS"],
    architecture: [
      {
        label: "Next.js Web App",
        note: "Role-based dashboards · mobile-first chat",
      },
      {
        label: "REST API + WebSocket Gateway",
        note: "Live messaging, presence, trip events",
      },
      { label: "Backend Services", note: "Dispatch, tracking, notifications" },
      {
        label: "Object Storage",
        note: "Presigned-URL uploads (delivery proof)",
      },
      { label: "Database", note: "Trips, users, messages" },
    ],
  },
  {
    slug: "resolve",
    name: "Resolve",
    category: "FinTech · Custodial Crypto Wallet",
    industry: "FinTech / Crypto",
    targetUsers: "Retail crypto users holding and moving funds",
    businessGoals:
      "Let users custody balances and transact with live, trustworthy market data, securely.",
    image: "/images/resolve2.png",
    tagline:
      "Custodial crypto wallet with live market data, secure transaction flows, and fraud controls.",
    liveUrl: "https://resolve-web-app-dev.vercel.app",
    repoUrl: "https://github.com/OmeriHQ/resolve-web-app",
    period: "2025 (Contract)",
    role: "Frontend Engineer (Contract)",
    featured: true,
    overview:
      "Resolve is a custodial crypto wallet letting users hold balances, track live markets, and move funds securely, built on the Quidax API with real-time pricing.",
    problem:
      "Financial products demand a frontend that is correct, secure, and trustworthy under real money movement, with live data, tight auth, and defenses against abuse.",
    solution: [
      "Built the wallet UI integrating the Quidax API for balances and transactions.",
      "Implemented real-time price updates over WebSockets for live market data.",
      "Designed a secure architecture with IP whitelisting and geo controls.",
      "Contributed to fraud-detection workflows on the client.",
    ],
    challenges: [
      "Presenting real-time financial data accurately without flicker or stale state.",
      "Building authentication and transaction flows that are secure by default.",
      "Surfacing risk and fraud signals without harming legitimate users.",
    ],
    results: [
      "A live, trustworthy wallet experience backed by real-time market data.",
      "Hardened access via IP whitelisting and geo controls.",
      "Client-side guardrails contributing to fraud prevention.",
    ],
    takeaways: [
      "In FinTech, 'correct and secure' is the feature: polish comes after trust.",
      "Real-time financial UIs need explicit state for loading, stale, and error.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "WebSockets",
      "Quidax API",
      "Tailwind CSS",
    ],
    architecture: [
      {
        label: "Next.js Web App",
        note: "Wallet UI · secure auth · transaction flows",
      },
      {
        label: "BFF / API Routes",
        note: "Session, request signing, access guards",
      },
      {
        label: "Quidax API (external)",
        note: "Balances, orders, transactions",
      },
      { label: "WebSocket Price Feed", note: "Real-time market data" },
    ],
  },
  {
    slug: "cititasker",
    name: "CitiTasker",
    category: "Marketplace · Payments & Escrow",
    industry: "Marketplace / Payments",
    targetUsers: "People outsourcing tasks and local service providers",
    businessGoals:
      "Enable trusted, escrow-backed transactions between strangers on a two-sided marketplace.",
    image: "/images/cititasker2.png",
    tagline:
      "Task marketplace connecting people who need tasks done with local providers, with escrow-backed payments.",
    liveUrl: "https://www.cititasker.com",
    repoUrl: "https://github.com/cititasker/CititaskerClient",
    period: "Ongoing",
    role: "Frontend Engineer",
    featured: true,
    overview:
      "CitiTasker is a community marketplace connecting people who need tasks done with local service providers looking to earn, covering discovery, proposals, secure payments, and dispute resolution.",
    problem:
      "Two-sided marketplaces only work when both sides trust the money and the process. CitiTasker needed secure payments, clear multi-step workflows, and reliable notifications across both sides.",
    solution: [
      "Built secure authentication with HTTP-only cookies and Next.js Server Actions for robust session handling.",
      "Developed multi-step workflows for task creation, service proposals, and dispute resolution with strong validation.",
      "Integrated the Paystack payment gateway with escrow, enabling trust-based transactions between parties.",
      "Designed a real-time notification system for task updates, messages, and payment events.",
      "Created data-rich dashboards and tables (filtering, sorting, pagination) with TanStack React Table.",
    ],
    challenges: [
      "Designing escrow flows that hold funds safely and release them fairly.",
      "Managing complex multi-step state with validation across a two-sided flow.",
      "Keeping data-dense dashboards fast as records grow.",
    ],
    results: [
      "Secure, escrow-backed transactions that build trust between strangers.",
      "Smooth multi-step task and proposal flows with robust validation.",
      "Performant dashboards via code splitting, dynamic imports, and React Query caching.",
    ],
    takeaways: [
      "Payments and escrow are a UX problem as much as an integration problem.",
      "Server Actions + HTTP-only cookies are a clean baseline for secure sessions.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Paystack",
      "TanStack Table",
      "React Query",
      "Tailwind CSS",
    ],
    architecture: [
      {
        label: "Next.js (App Router) Web App",
        note: "Server Actions · HTTP-only cookie sessions",
      },
      { label: "API Layer", note: "Tasks, proposals, disputes, notifications" },
      { label: "Paystack (external)", note: "Payments + escrow" },
      { label: "Database", note: "Users, tasks, transactions" },
    ],
  },
  {
    slug: "spleet",
    name: "Spleet Africa",
    category: "PropTech · Rentals & Financing",
    industry: "PropTech / Rentals",
    targetUsers: "Landlords and tenants (renters)",
    businessGoals:
      "Make renting friction-free and financeable, with verification, automated rent, and rental loans.",
    image: "/images/spleet.png",
    tagline:
      "Rental platform for landlords and tenants, leasing, tenant verification, automated rent, and rental loans.",
    liveUrl: "https://spleet.africa",
    period: "2021 to 2024",
    role: "Lead Frontend Engineer",
    featured: false,
    overview:
      "Spleet is a PropTech platform where landlords lease apartments and tenants rent flexibly, with tenant verification, automated rent collection, and a credit facility for financing rent.",
    problem:
      "Renting in the region is friction-heavy and cash-flow-hard for tenants. Spleet needed a trustworthy marketplace plus a financing product, built on a frontend that could move fast as the product evolved.",
    solution: [
      "Architected scalable frontend systems that supported rapid feature delivery.",
      "Built the rental marketplace and a credit-facility product for financing rent.",
      "Established code-quality standards and led frontend architecture decisions.",
      "Mentored junior engineers and drove cross-functional collaboration.",
    ],
    challenges: [
      "Balancing speed of delivery with an architecture that wouldn't buckle as scope grew.",
      "Building financial (rental-loan) flows that are clear and trustworthy.",
      "Raising team-wide quality while shipping continuously.",
    ],
    results: [
      "Recognized as Best Frontend Engineer (Feb 2023).",
      "A maintainable architecture that supported continuous product growth.",
      "Higher team-wide code quality through standards and mentorship.",
    ],
    takeaways: [
      "Leadership is multiplying output through standards and mentorship, not just shipping more yourself.",
      "Financial UX in PropTech must make trust legible at every step.",
    ],
    stack: ["Vue.js", "Nuxt.js", "Vuex", "Pinia", "TypeScript", "Tailwind CSS"],
    architecture: [
      {
        label: "Nuxt (Vue 3) Web App",
        note: "Marketplace + financing flows · Vuex/Pinia",
      },
      { label: "REST API Layer", note: "Listings, leases, payments, KYC" },
      { label: "Backend Services", note: "Rent automation, credit/loan logic" },
      { label: "Database", note: "Listings, tenants, transactions" },
    ],
  },
  {
    slug: "tavi-dev-blog",
    name: "Tavi / Dev",
    category: "Content Platform · Developer Blog",
    industry: "Technology / Developer Tools",
    targetUsers:
      "Developers, engineers, and technology enthusiasts interested in practical software engineering insights",
    businessGoals:
      "Create an open-space platform for sharing practical engineering knowledge while using the product as a hands-on environment for deepening backend engineering skills.",
    image: "/images/tavi-dev2.png",
    tagline:
      "Open-space developer blog built to share engineering insights while exploring NestJS, GraphQL, Prisma, and PostgreSQL.",
    liveUrl: "https://tavi-blog.vercel.app",
    repoUrl: "https://github.com/jtaiwo09/Tavi-dev-blog",
    period: "2026",
    role: "Full-Stack Engineer · Product Design",
    featured: true,
    overview:
      "Tavi is an open-space blogging platform for sharing ideas around technology, software development, engineering, and practical lessons from building software. I built it primarily as a hands-on learning project to move beyond my usual frontend focus and explore backend architecture with NestJS, GraphQL, Prisma, and PostgreSQL.",
    problem:
      "As a frontend engineer, most of my backend experience had been centered around Express.js, Mongoose, and MongoDB. I wanted a practical project that would force me to work with a more structured backend architecture while also giving me a real product to build, use, and evolve.",
    solution: [
      "Designed and built an open-space blogging platform with a modern, responsive reading and publishing experience.",
      "Built the backend with NestJS to explore modules, dependency injection, providers, controllers, services, guards, decorators, pipes, middleware, and interceptors.",
      "Implemented REST and GraphQL APIs and explored how GraphQL entities map into the application layer.",
      "Integrated Prisma with PostgreSQL and modeled one-to-one, one-to-many, and many-to-many relationships.",
      "Implemented DTO-based validation and transformation to establish clear contracts for incoming API data.",
      "Explored practical backend concerns including circular dependencies, Prisma 7, CommonJS/ESM compatibility, and PostgreSQL connection pooling.",
    ],
    challenges: [
      "Adapting from Express's relatively unopinionated structure to NestJS's modular and dependency-injection-driven architecture.",
      "Understanding how modules, providers, dependency lifecycles, and circular dependencies interact in a larger backend application.",
      "Working through the differences between MongoDB document modeling and relational data modeling with PostgreSQL and Prisma.",
      "Navigating the practical integration challenges around Prisma 7, CommonJS/ESM, and database connection management.",
      "Designing a backend architecture that remains understandable while experimenting with both REST and GraphQL.",
    ],
    results: [
      "A working blogging platform for publishing and sharing software engineering content.",
      "Hands-on experience building a structured backend with NestJS rather than relying solely on Express.",
      "Practical experience with GraphQL, Prisma, PostgreSQL, relational data modeling, validation, and dependency injection.",
      "A deeper understanding of backend architectural trade-offs and separation of concerns.",
      "A foundation for exploring NestJS microservices, messaging, event-driven architecture, and distributed systems next.",
    ],
    takeaways: [
      "Working on a real product is one of the most effective ways to understand a new backend framework beyond its documentation.",
      "NestJS's modular architecture and dependency injection provide a useful perspective on structuring larger backend applications.",
      "Moving from document-oriented MongoDB to relational PostgreSQL modeling changes how application data and relationships need to be designed.",
      "The goal of the project was not just to ship another blog, but to explore, build, break things, and understand how they work.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "GraphQL",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    architecture: [
      {
        label: "Next.js Web App",
        note: "App Router · SEO · responsive reading & publishing UI",
      },
      {
        label: "NestJS Backend",
        note: "Modules · DI · controllers · services · guards · pipes",
      },
      {
        label: "GraphQL + REST APIs",
        note: "Content, users, authentication, and application data",
      },
      {
        label: "Prisma ORM",
        note: "Relational modeling · validation · database access",
      },
      {
        label: "PostgreSQL",
        note: "Users, posts, relationships, and application data",
      },
    ],
  },

  // {
  //   slug: "videosqueeze",
  //   name: "VideoSqueeze",
  //   category: "Product · Developer Tooling & Media",
  //   industry: "Developer Tools / Media",
  //   targetUsers:
  //     "Anyone who needs to shrink large screen recordings without uploading them to a cloud service",
  //   businessGoals:
  //     "Make compressing big videos fast and effortless while keeping files 100% private and on-device.",
  //   image: "/images/videosqueeze.png",
  //   tagline:
  //     "Fully-local Mac video compressor with a Next.js marketing & download site — fast, private, open source.",
  //   liveUrl: "https://videosqueeze-web.vercel.app",
  //   repoUrl: "https://github.com/jtaiwo09/videosqueeze",
  //   period: "2026",
  //   role: "Frontend Engineer (web app & desktop UI) · Product Design",
  //   featured: true,
  //   overview:
  //     "VideoSqueeze is a self-initiated product that compresses large screen recordings locally on a Mac — no uploads, no account. I built the full frontend: the Next.js marketing and download website, and the desktop app's React interface, from drag-and-drop and quality presets to a synchronized side-by-side video comparison player.",
  //   problem:
  //     "Most online compressors force you to upload multi-gigabyte recordings to a server — slow, bandwidth-heavy, and a privacy concern. The product needed a frontend that made on-device compression feel effortless for non-technical users, plus a fast, SEO-friendly site to distribute it.",
  //   solution: [
  //     "Built the marketing & download site in Next.js (App Router) — statically generated, with full SEO: metadata, Open Graph image, sitemap, robots, and SoftwareApplication JSON-LD. Deployed on Vercel.",
  //     "Designed and built the desktop app's React UI: drag-and-drop intake, High/Medium/Low/Custom quality presets, an accurate pre-compression size estimate, and live encoding progress.",
  //     "Engineered a synchronized dual-video comparison player — side-by-side and a draggable split-slider — with one shared transport and drift correction so both videos stay in lockstep.",
  //     "Abstracted the work behind a TypeScript CompressionEngine interface so the same UI can drive native compression on desktop today and run in-browser (WebAssembly) when hosted later.",
  //     "Designed a clean, dark, responsive interface and a reusable Tailwind design system shared across the app and the site.",
  //   ],
  //   challenges: [
  //     "Building a frame-accurate, synchronized two-video player in React without drift or jank.",
  //     "Designing a compression UX that's trustworthy for non-technical users — clear estimates, live progress, and a preview-before-you-save flow.",
  //     "Keeping one React UI portable across two runtimes (native desktop and future in-browser) behind a single engine contract.",
  //   ],
  //   results: [
  //     "A polished, fully responsive desktop UI plus a live, SEO-optimized download site shipped on Vercel.",
  //     "Side-by-side comparison that lets users verify quality before committing — a real trust feature.",
  //     "Open-sourced on GitHub with a versioned release; the engine abstraction keeps a future web build a UI-free swap.",
  //   ],
  //   takeaways: [
  //     "A clean engine interface lets a single frontend target multiple runtimes without rewrites.",
  //     "For a tool, trust is the UX: accurate estimates, visible progress, and verify-before-save matter more than chrome.",
  //   ],
  //   stack: [
  //     "Next.js",
  //     "React",
  //     "TypeScript",
  //     "Tailwind CSS",
  //     "Tauri",
  //     "FFmpeg",
  //     "Vercel",
  //   ],
  //   architecture: [
  //     {
  //       label: "Next.js Download Site",
  //       note: "App Router · SSG · SEO/OG/JSON-LD · Vercel",
  //     },
  //     {
  //       label: "React Desktop UI (Tauri shell)",
  //       note: "Drag-drop, presets, progress, compare player",
  //     },
  //     {
  //       label: "CompressionEngine (TypeScript interface)",
  //       note: "Native now · WebAssembly-ready for web",
  //     },
  //     {
  //       label: "Local Compression (FFmpeg)",
  //       note: "Hardware-accelerated · 100% offline",
  //     },
  //   ],
  // },
];
