export interface ProductFileEntry {
  path: string;
  description: string;
}

export interface ContraProduct {
  id:
    | "gtmCapiSuite"
    | "quantumFraudEngine"
    | "dtcSubscriptionEngine"
    | "saasDashboardStarter"
    | "medusaMarketplaceCore";
  title: string;
  contraUrl: string;
  terminalCommand: string;
  summary: string;
  deliverables: [string, string, string];
  stack: string[];
  packageZipName: string;
  licenseSummary: string;
  files: ProductFileEntry[];
}

export interface ContraService {
  id:
    | "growthSprint"
    | "edgeFraudService"
    | "headlessStorefrontService"
    | "saasMvpService";
  title: string;
  timeline: string;
  contraUrl: string;
  summary: string;
  deliverables: [string, string, string, string];
}

export const CONTRA_PRODUCTS: Record<ContraProduct["id"], ContraProduct> = {
  gtmCapiSuite: {
    id: "gtmCapiSuite",
    title: "Enterprise Server-Side GTM & Multi-Platform CAPI Attribution",
    contraUrl:
      "https://contra.com/products/Qukdj4Oh-enterprise-server-side-gtm-and-multi-platform-capi-attribution",
    terminalCommand: "sgtm-docker → Meta CAPI + GA4 (0% Signal Loss)",
    summary:
      "First-party server-side tagging architecture engineered to bypass ad-blockers and ITP cookie expiration. Routes deduplicated conversion events across Meta, Google, and TikTok with 9.6/10 Event Match Quality.",
    deliverables: [
      "Dockerized sGTM server container & Cloudflare proxy",
      "Meta CAPI, Google Enhanced Conv & TikTok Events API",
      "Typed Next.js/React DataLayer SDK with deduplication",
    ],
    stack: ["Docker", "sGTM", "TypeScript", "Meta CAPI", "GA4"],
    packageZipName: "sgtm-capi-attribution-v1.0.zip",
    licenseSummary:
      "Single-organization & unlimited client deployment commercial license. Includes full TypeScript source, Docker manifests, and sGTM container templates.",
    files: [
      {
        path: "docker-compose.yml",
        description: "Multi-container sGTM tagging server, preview server & Redis cache",
      },
      {
        path: "cloudflare-proxy/worker.ts",
        description: "First-party edge proxy stripping tracker blocks & setting HttpOnly cookies",
      },
      {
        path: "gtm/gtm-server-container.json",
        description: "Pre-wired sGTM container with GA4, Meta CAPI & TikTok Events API",
      },
      {
        path: "sdk/datalayer.ts",
        description: "Typed Next.js/React DataLayer push SDK with deterministic event_id",
      },
      {
        path: "sdk/capi-dedup.ts",
        description: "SHA-256 PII normalizer & server-side CAPI dispatcher with dedup",
      },
      {
        path: ".env.example",
        description: "Environment template for GTM container config, Meta, GA4 & TikTok tokens",
      },
      {
        path: "README.md",
        description: "Quickstart deployment guide for Docker, Cloudflare & Next.js",
      },
      {
        path: "LICENSE-COMMERCIAL.txt",
        description: "Commercial usage & client deployment license",
      },
    ],
  },
  quantumFraudEngine: {
    id: "quantumFraudEngine",
    title: "Quantum Edge Fraud Shield & Stripe Radar Pre-Scoring Engine",
    contraUrl:
      "https://contra.com/products/xWrLfQGn-quantum-edge-fraud-shield-and-stripe-radar-pre-scoring-engine",
    terminalCommand: "worker.ts → riskScore: 12/100 (68ms Edge Eval)",
    summary:
      "Sub-70ms Cloudflare Edge pre-scoring middleware that intercepts card-testing bots and velocity spikes before they hit Stripe. Pairs with 30+ custom Radar rules to slash false declines and chargebacks.",
    deliverables: [
      "Cloudflare Worker + Redis Edge KV pre-scoring middleware",
      "30+ custom Stripe Radar rules for dynamic 3DS 2.0",
      "Idempotent Stripe webhook & dispute alert handlers",
    ],
    stack: ["Cloudflare Workers", "Redis KV", "Stripe Radar", "TypeScript"],
    packageZipName: "quantum-edge-fraud-shield-v1.0.zip",
    licenseSummary:
      "Commercial production license for unlimited storefronts and payment gateways. Includes Wrangler config, Edge Worker, Radar ruleset, and unit tests.",
    files: [
      {
        path: "wrangler.toml",
        description: "Cloudflare Worker deployment & Edge KV namespace configuration",
      },
      {
        path: "src/worker.ts",
        description: "IP/ASN, geo-mismatch, disposable email & velocity risk scorer",
      },
      {
        path: "src/webhooks/stripe-radar.ts",
        description: "HMAC-verified, KV-idempotent early fraud warning & dispute handler",
      },
      {
        path: "stripe-radar-rules/radar-rulesets.txt",
        description: "30+ production Stripe Radar rules for dynamic 3DS 2.0 & bot defense",
      },
      {
        path: "tests/scoring.test.ts",
        description: "Automated test suite covering velocity, ASN & geo-mismatch cases",
      },
      {
        path: "package.json",
        description: "TypeScript, Wrangler & Vitest dependencies and scripts",
      },
      {
        path: ".env.example",
        description: "Stripe secret, webhook signing secret & Slack alert webhook template",
      },
      {
        path: "README.md",
        description: "Edge deployment & Stripe Radar rule import instructions",
      },
      {
        path: "LICENSE-COMMERCIAL.txt",
        description: "Commercial usage & client deployment license",
      },
    ],
  },
  dtcSubscriptionEngine: {
    id: "dtcSubscriptionEngine",
    title: "DTC Subscription & Smart Dunning Engine (Stripe Billing v3)",
    contraUrl:
      "https://contra.com/products/ZMRBLqHs-dtc-subscription-and-smart-dunning-engine-stripe-billing-v3",
    terminalCommand: "dunning-worker → +62% Failed Rebill Recovery",
    summary:
      "Complete recurring revenue engine built for high-volume DTC brands on Stripe Billing v3. Combines a frictionless self-serve subscriber portal with an automated Redis dunning retry worker.",
    deliverables: [
      "Next.js self-serve subscriber portal (skip, swap, cadence)",
      "Node.js + Redis smart dunning retry & card-updater worker",
      "Stripe Billing v3 lifecycle webhooks & email templates",
    ],
    stack: ["Next.js", "Node.js", "Stripe Billing v3", "Redis"],
    packageZipName: "dtc-subscription-dunning-v1.0.zip",
    licenseSummary:
      "Full commercial license for DTC brands and agencies. Includes React subscriber portal, Redis dunning worker, webhook handlers, and HTML email templates.",
    files: [
      {
        path: "src/components/SubscriberPortal.tsx",
        description: "Self-serve portal for skip, SKU swap, cadence & pause retention flow",
      },
      {
        path: "src/workers/dunningRetryWorker.ts",
        description: "Redis-backed exponential backoff retry & soft/hard decline classifier",
      },
      {
        path: "src/api/webhooks/stripe-billing.ts",
        description: "Stripe Billing v3 webhook handler for invoice & payment method events",
      },
      {
        path: "emails/rebill-recovery.html",
        description: "Responsive dark-mode HTML dunning recovery email with 1-click CTA",
      },
      {
        path: "package.json",
        description: "Next.js, Stripe SDK & ioredis dependencies",
      },
      {
        path: ".env.example",
        description: "Stripe Billing v3, Redis URL & transactional email env template",
      },
      {
        path: "README.md",
        description: "Setup guide for subscriber portal, dunning worker & webhooks",
      },
      {
        path: "LICENSE-COMMERCIAL.txt",
        description: "Commercial usage & client deployment license",
      },
    ],
  },
  saasDashboardStarter: {
    id: "saasDashboardStarter",
    title: "Full-Cycle SaaS & Real-Time BI Analytics Dashboard Starter",
    contraUrl:
      "https://contra.com/products/EM4cruj2-full-cycle-saa-s-and-real-time-bi-analytics-dashboard-starter",
    terminalCommand: "monorepo → Multi-Tenant RBAC + Stripe Billing",
    summary:
      "Production-ready multi-tenant SaaS foundation with strict organization isolation, role-based access control, and Stripe subscription syncing. Ships with a real-time BI cohort & MRR analytics grid.",
    deliverables: [
      "Next.js 14 + Node.js + PostgreSQL (Prisma) monorepo",
      "Multi-tenant workspaces, invites & RBAC permissions",
      "Stripe subscriptions, customer portal & BI cohort charts",
    ],
    stack: ["Next.js 14", "PostgreSQL", "Prisma", "Stripe", "TypeScript"],
    packageZipName: "saas-bi-dashboard-starter-v1.0.zip",
    licenseSummary:
      "Unlimited commercial SaaS product license. Includes Prisma multi-tenant schema, RBAC guard library, App Router Stripe webhooks, and BI dashboard UI.",
    files: [
      {
        path: "prisma/schema.prisma",
        description: "Multi-tenant Organization, User, Membership, RBAC & Subscription models",
      },
      {
        path: "src/lib/rbac.ts",
        description: "Typed permission matrix, requireRole guard & tenant isolation helpers",
      },
      {
        path: "src/app/api/stripe/webhook/route.ts",
        description: "Next.js App Router Stripe webhook syncing plans & cancellations to Prisma",
      },
      {
        path: "src/components/BiAnalyticsGrid.tsx",
        description: "MRR, net revenue retention & cohort analytics dashboard grid",
      },
      {
        path: "package.json",
        description: "Next.js 14, Prisma, Stripe & Lucide dependencies",
      },
      {
        path: ".env.example",
        description: "PostgreSQL DATABASE_URL, Stripe keys & auth secret template",
      },
      {
        path: "README.md",
        description: "Database migration, webhook forwarding & local dev quickstart",
      },
      {
        path: "LICENSE-COMMERCIAL.txt",
        description: "Commercial usage & client deployment license",
      },
    ],
  },
  medusaMarketplaceCore: {
    id: "medusaMarketplaceCore",
    title: "Multi-Vendor Marketplace Core (MedusaJS & Stripe Connect)",
    contraUrl:
      "https://contra.com/products/VYwQAQd6-multi-vendor-marketplace-core-medusa-js-and-stripe-connect",
    terminalCommand: "redis-mutex → 0 Stock Collisions • Split Ledger",
    summary:
      "High-concurrency multi-vendor marketplace engine combining MedusaJS v2 with Stripe Connect Custom split payouts. Eliminates flash-sale overselling via distributed Redis Lua-script inventory locks.",
    deliverables: [
      "MedusaJS v2 + Next.js buyer storefront & vendor dashboard",
      "Stripe Connect Custom automated split-payout ledger",
      "Distributed Redis atomic inventory lock + Docker manifests",
    ],
    stack: ["MedusaJS v2", "Stripe Connect", "Redis Cluster", "Docker"],
    packageZipName: "medusa-stripe-connect-marketplace-v1.0.zip",
    licenseSummary:
      "Enterprise commercial license for multi-vendor marketplaces. Includes split-payout ledger, Redis Lua mutex, Docker Compose, and Kubernetes HPA manifests.",
    files: [
      {
        path: "docker-compose.yml",
        description: "MedusaJS v2, PostgreSQL, Redis Cluster & storefront orchestration",
      },
      {
        path: "src/services/stripeConnectSplitLedger.ts",
        description: "Stripe Connect Custom automated split-payout & platform fee ledger",
      },
      {
        path: "src/services/redisInventoryMutex.ts",
        description: "Distributed Redis Lua-script atomic inventory lock/release service",
      },
      {
        path: "src/config/marketplace.ts",
        description: "Vendor commission tiers, payout schedules & multi-currency config",
      },
      {
        path: "k8s/deployment.yaml",
        description: "Production Kubernetes Deployment, Service & HPA autoscaling manifests",
      },
      {
        path: "package.json",
        description: "MedusaJS v2, Stripe Connect & ioredis dependencies",
      },
      {
        path: ".env.example",
        description: "Medusa, PostgreSQL, Redis & Stripe Connect platform keys",
      },
      {
        path: "README.md",
        description: "Marketplace architecture, Docker & Kubernetes deployment guide",
      },
      {
        path: "LICENSE-COMMERCIAL.txt",
        description: "Commercial usage & client deployment license",
      },
    ],
  },
};

export const CONTRA_PRODUCTS_LIST: ContraProduct[] = [
  CONTRA_PRODUCTS.gtmCapiSuite,
  CONTRA_PRODUCTS.quantumFraudEngine,
  CONTRA_PRODUCTS.dtcSubscriptionEngine,
  CONTRA_PRODUCTS.saasDashboardStarter,
  CONTRA_PRODUCTS.medusaMarketplaceCore,
];

export const CONTRA_SERVICES: Record<ContraService["id"], ContraService> = {
  growthSprint: {
    id: "growthSprint",
    title: "Full-Stack Growth Sprint: High-Converting Landing Page & Funnel",
    timeline: "1–2 WEEKS",
    // REPLACE WITH DIRECT CONTRA SERVICE URL
    contraUrl: "https://contra.com/nial_miller_yvoqidcv",
    summary:
      "Rapid go-to-market execution combining conversion copywriting, sub-second Next.js landing page engineering, CRM lead routing, and server-side CAPI tracking.",
    deliverables: [
      "Conversion copywriting structure (PAS & Hero-Proof-Action)",
      "Custom Next.js 14 landing page (100/100 Core Web Vitals)",
      "Bidirectional CRM webhook & lead-capture pipeline",
      "Dual Meta CAPI / GA4 server-side pixel & A/B test setup",
    ],
  },
  edgeFraudService: {
    id: "edgeFraudService",
    title: "Global Checkout & Edge Fraud Defense (Stripe + Cloudflare)",
    timeline: "2–3 WEEKS",
    // REPLACE WITH DIRECT CONTRA SERVICE URL
    contraUrl: "https://contra.com/nial_miller_yvoqidcv",
    summary:
      "End-to-end payment hardening and edge bot mitigation engineered to cut chargebacks, eliminate card-testing attacks, and recover false declines.",
    deliverables: [
      "Cloudflare Worker + Redis Edge KV pre-scoring middleware",
      "30+ custom Stripe Radar rules with dynamic 3DS 2.0",
      "Multi-currency Stripe Elements & Apple/Google Pay checkout",
      "Idempotent webhook handlers & real-time dispute alerting",
    ],
  },
  headlessStorefrontService: {
    id: "headlessStorefrontService",
    title: "Sub-Second Headless E-Commerce Storefront (Next.js & Shopify)",
    timeline: "3–4 WEEKS",
    // REPLACE WITH DIRECT CONTRA SERVICE URL
    contraUrl: "https://contra.com/nial_miller_yvoqidcv",
    summary:
      "Complete headless migration decoupling your Shopify catalog into an edge-cached Next.js 14 storefront built for sub-800ms TTFB and maximum mobile ROAS.",
    deliverables: [
      "Next.js 14 App Router + Shopify Storefront GraphQL API",
      "Optimistic <16ms slide-out cart drawer & 1-tap checkout",
      "Edge-cached ISR product pages & AVIF/WebP media pipeline",
      "Full Lighthouse CI 100/100 performance & SEO schema setup",
    ],
  },
  saasMvpService: {
    id: "saasMvpService",
    title: "Full-Cycle SaaS Product Design & Full-Stack Web App MVP",
    timeline: "4–6 WEEKS",
    // REPLACE WITH DIRECT CONTRA SERVICE URL
    contraUrl: "https://contra.com/nial_miller_yvoqidcv",
    summary:
      "Zero-to-one SaaS architecture and product engineering from database schema to production deployment, complete with multi-tenancy and Stripe billing.",
    deliverables: [
      "Multi-tenant PostgreSQL + Prisma schema & RBAC auth",
      "Next.js 14 App Router UI & real-time analytics dashboard",
      "Stripe Billing subscriptions, webhooks & customer portal",
      "CI/CD pipeline, staging environment & Vercel production launch",
    ],
  },
};

export const CONTRA_SERVICES_LIST: ContraService[] = [
  CONTRA_SERVICES.growthSprint,
  CONTRA_SERVICES.edgeFraudService,
  CONTRA_SERVICES.headlessStorefrontService,
  CONTRA_SERVICES.saasMvpService,
];

export const CONTRA_TYPE_FOUNDRY = {
  bundle:
    "https://contra.com/products/8kYXFADn-niallm-type-foundry-bundle-5-commercial-display-and-ui-fonts",
  vanguardSans:
    "https://contra.com/products/89kud3C5-vanguard-sans-architectural-geometric-tech-display-font",
  naxosMono:
    "https://contra.com/products/OWJ6qsVJ-naxos-mono-developer-and-ui-monospace-typeface-otfwoff2",
  atelierStencil:
    "https://contra.com/products/U7FlF8l1-atelier-stencil-high-contrast-luxury-editorial-font",
  quantumGrid:
    "https://contra.com/products/dM99m8Wt-quantum-grid-modular-cyber-matrix-display-typeface",
  bedfordBrutal:
    "https://contra.com/products/JqEB3wAE-bedford-brutal-heavy-neo-brutalist-condensed-display-font",
} as const;

export interface TypeFoundryFont {
  id: "vanguardSans" | "naxosMono" | "atelierStencil" | "quantumGrid" | "bedfordBrutal";
  name: string;
  subtitle: string;
  woff2File: string;
  specimenClass: string;
  contraUrl: string;
}

export const TYPE_FOUNDRY_FONTS: TypeFoundryFont[] = [
  {
    id: "vanguardSans",
    name: "Vanguard Sans",
    subtitle: "Architectural Geometric Tech Display",
    woff2File: "VanguardSans-Bold.woff2",
    specimenClass: "font-specimen-vanguard",
    contraUrl: CONTRA_TYPE_FOUNDRY.vanguardSans,
  },
  {
    id: "naxosMono",
    name: "Naxos Mono",
    subtitle: "Developer & UI Fixed-Width Monospace",
    woff2File: "NaxosMono-Regular.woff2",
    specimenClass: "font-specimen-naxos",
    contraUrl: CONTRA_TYPE_FOUNDRY.naxosMono,
  },
  {
    id: "atelierStencil",
    name: "Atelier Stencil",
    subtitle: "High-Contrast Luxury Editorial Stencil",
    woff2File: "AtelierStencil-Display.woff2",
    specimenClass: "font-specimen-atelier",
    contraUrl: CONTRA_TYPE_FOUNDRY.atelierStencil,
  },
  {
    id: "quantumGrid",
    name: "Quantum Grid",
    subtitle: "Modular Cyber-Matrix Chamfered Display",
    woff2File: "QuantumGrid-Display.woff2",
    specimenClass: "font-specimen-quantum",
    contraUrl: CONTRA_TYPE_FOUNDRY.quantumGrid,
  },
  {
    id: "bedfordBrutal",
    name: "Bedford Brutal",
    subtitle: "Heavy Industrial Neo-Brutalist Condensed",
    woff2File: "BedfordBrutal-Heavy.woff2",
    specimenClass: "font-specimen-bedford",
    contraUrl: CONTRA_TYPE_FOUNDRY.bedfordBrutal,
  },
];
