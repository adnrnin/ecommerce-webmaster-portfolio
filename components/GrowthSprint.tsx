"use client";

import React, { useState, useMemo } from "react";
import {
  Rocket,
  Target,
  Layers,
  Sparkles,
  Zap,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Code2,
  Database,
  Cpu,
  ShieldCheck,
  Smartphone,
  Monitor,
  Flame,
  FileText,
  Split,
  Eye,
  Activity,
  Check,
  Send,
  Sliders,
  DollarSign,
  ChevronRight,
  Clock,
  PieChart
} from "lucide-react";

export const GrowthSprint: React.FC = () => {
  const [activeDeliverable, setActiveDeliverable] = useState<number>(0);
  const [copyComparisonMode, setCopyComparisonMode] = useState<"engineered" | "generic">("engineered");
  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile">("desktop");
  const [testSplit, setTestSplit] = useState<number>(50);
  const [simulatedLeadSubmitted, setSimulatedLeadSubmitted] = useState<boolean>(false);
  const [leadEmail, setLeadEmail] = useState<string>("founder@growthbrand.co");

  // Funnel ROI Calculator State
  const [monthlyTraffic, setMonthlyTraffic] = useState<number>(25000);
  const [currentConversionRate, setCurrentConversionRate] = useState<number>(1.8);
  const [averageOrderValue, setAverageOrderValue] = useState<number>(120);

  // Projected conversion rate with Growth Sprint (+1.6% absolute lift)
  const projectedConversionRate = useMemo(() => {
    return +(currentConversionRate + 1.6).toFixed(1);
  }, [currentConversionRate]);

  const currentRevenue = useMemo(() => {
    return Math.round(monthlyTraffic * (currentConversionRate / 100) * averageOrderValue);
  }, [monthlyTraffic, currentConversionRate, averageOrderValue]);

  const projectedRevenue = useMemo(() => {
    return Math.round(monthlyTraffic * (projectedConversionRate / 100) * averageOrderValue);
  }, [monthlyTraffic, projectedConversionRate, averageOrderValue]);

  const monthlyIncrementalRevenue = projectedRevenue - currentRevenue;

  const deliverables = [
    {
      id: "copywriting",
      title: "Conversion Copywriting Structure",
      subtitle: "PAS & Value-Proposition Frameworks",
      icon: FileText,
      badge: "Narrative Engineering",
      summary:
        "Scientific objection-obliteration messaging designed to hold attention, anchor brand authority, and compel high-intent action.",
      bullets: [
        "Problem-Agitate-Solve (PAS) & Hero-Proof-Action psychological hierarchy",
        "Offer architecture & frictionless risk-reversal guarantees",
        "Micro-copy tuning for high-velocity mobile click-through rates",
      ],
    },
    {
      id: "design-dev",
      title: "Custom Landing Page Design & Deployment",
      subtitle: "Sub-Second Next.js & Tailwind Build",
      icon: Code2,
      badge: "Full-Stack Build",
      summary:
        "Bespoke, high-aesthetic Fintech/E-com studio visual design built with Next.js 14 App Router for sub-800ms global page loads.",
      bullets: [
        "100/100 Core Web Vitals (LCP < 0.8s, CLS 0.00, INP < 20ms)",
        "Mobile-first ergonomic tap targets and zero cumulative layout shifts",
        "Clean, zero-bloat atomic CSS styling deployed to Vercel / Cloudflare Edge",
      ],
    },
    {
      id: "lead-crm",
      title: "Lead-Capture & CRM Integration",
      subtitle: "Bidirectional Automated Data Pipeline",
      icon: Database,
      badge: "Pipeline Automation",
      summary:
        "Frictionless lead routing, multi-step qualification, and instant webhook synchronization directly into your sales infrastructure.",
      bullets: [
        "Sub-50ms edge webhooks to HubSpot, Salesforce, Klaviyo, or Zapier/Make",
        "Automated domain enrichment and disposable-email filter gates",
        "Multi-step progressive profiling to double qualification completion",
      ],
    },
    {
      id: "pixels-tracking",
      title: "Conversion Pixel & Server-Side Tracking",
      subtitle: "Meta CAPI + GA4 sGTM Architecture",
      icon: Activity,
      badge: "100% Attribution",
      summary:
        "Bulletproof server-side tracking bypassing ad-blockers and iOS 14.5+ ITP cookie degradation with 9.4/10 Event Match Quality.",
      bullets: [
        "Meta Conversions API (CAPI) & Google Analytics 4 Server-Side Container",
        "First-party HTTP-only cookie persistence resisting browser tracking blocks",
        "Enhanced e-commerce telemetry for Begin_Checkout, Purchase & Lead events",
      ],
    },
    {
      id: "ab-testing",
      title: "A/B Test Readiness & Experimentation",
      subtitle: "Edge-Middleware Split Routing",
      icon: Split,
      badge: "CRO Infrastructure",
      summary:
        "Zero-flicker edge routing infrastructure ready for continuous statistical experimentation and high-confidence funnel lift.",
      bullets: [
        "Edge-middleware variant routing with 0ms visual redirect delay",
        "Pre-engineered variant hooks for headlines, hero CTAs, and pricing tables",
        "Integrated statistical significance tracking to isolate winning variations",
      ],
    },
  ];

  return (
    <section id="growth-sprint" className="py-24 bg-[#080c14] border-t border-slate-900 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/10 via-indigo-500/10 to-transparent blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium mb-4 shadow-inner-glow">
            <Rocket className="w-3.5 h-3.5 animate-pulse" />
            <span>FULL-STACK GROWTH SPRINT • 14-DAY GTM ENGINE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            High-Converting Landing Page &{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Funnel Infrastructure Setup
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            Go-to-market design, performance engineering, and full-stack tracking infrastructure. 
            We turn ad spend and qualified traffic into high-converting revenue pipelines in a 14-day execution sprint.
          </p>
        </div>

        {/* Deliverables Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          {/* Left Column: Deliverables Selector Pills */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Core Sprint Deliverables:</span>
              <span className="text-emerald-400 font-bold">5 Pillars</span>
            </div>

            {deliverables.map((item, idx) => {
              const IconComp = item.icon;
              const isActive = activeDeliverable === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveDeliverable(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${
                    isActive
                      ? "bg-[#0d1424] border-emerald-500/60 shadow-lg shadow-emerald-950/30"
                      : "bg-[#090d16]/80 border-slate-800/80 hover:bg-[#0c1220] hover:border-slate-700"
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg shrink-0 transition-colors ${
                      isActive
                        ? "bg-emerald-500 text-slate-950 shadow-glow-emerald"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    <IconComp className="w-4 h-4" />
                  </div>

                  <div className="flex-grow min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`text-xs sm:text-sm font-bold truncate ${isActive ? "text-white" : "text-slate-300"}`}>
                        {item.title}
                      </h3>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded shrink-0 ${
                        isActive ? "bg-emerald-950 border border-emerald-500/40 text-emerald-300" : "bg-slate-900 text-slate-500"
                      }`}>
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{item.subtitle}</p>
                  </div>
                </button>
              );
            })}

            <div className="pt-4">
              <a
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-glow-emerald transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Reserve Next Growth Sprint Slot</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: High-Fidelity Procedural Visuals according to Active Deliverable */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl border border-slate-800/90 p-6 sm:p-7 relative overflow-hidden shadow-2xl">
              {/* Visual Component 1: Conversion Copywriting Structure */}
              {activeDeliverable === 0 && (
                <div className="space-y-5 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                        DELIVERABLE 01 • COPY ARCHITECTURE
                      </span>
                      <h4 className="text-base font-bold text-white mt-0.5">
                        High-Converting Copy Hierarchy & Objection Eradication
                      </h4>
                    </div>
                    {/* Toggle generic vs engineered */}
                    <div className="flex bg-[#080c14] p-1 rounded-lg border border-slate-800 text-xs">
                      <button
                        onClick={() => setCopyComparisonMode("engineered")}
                        className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all ${
                          copyComparisonMode === "engineered"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        Engineered Copy
                      </button>
                      <button
                        onClick={() => setCopyComparisonMode("generic")}
                        className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all ${
                          copyComparisonMode === "generic"
                            ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        Generic Fluff
                      </button>
                    </div>
                  </div>

                  {/* Copy Anatomy Inspector Card */}
                  <div className="bg-[#0b101c] border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-3.5">
                    {copyComparisonMode === "engineered" ? (
                      <>
                        <div className="space-y-1">
                          <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-bold">
                            [01. Hook & Primary Value Prop]
                          </span>
                          <div className="p-3 bg-[#080d16] border border-emerald-500/30 rounded-lg text-slate-100 font-semibold leading-relaxed">
                            &ldquo;Cut Customer Acquisition Costs by 38% with Sub-Second Headless Checkouts That Never Abandon Mobile Shoppers.&rdquo;
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] text-cyan-400 uppercase tracking-wider font-bold">
                            [02. Objection Obliteration Matrix]
                          </span>
                          <div className="p-3 bg-[#080d16] border border-cyan-500/30 rounded-lg text-slate-300 space-y-1">
                            <div className="flex items-center gap-1.5 text-slate-200">
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Zero platform lock-in • Works with existing Shopify or custom catalogs</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-200">
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>14-day delivery SLA with pre-built A/B experimentation harness</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] text-indigo-400 uppercase tracking-wider font-bold">
                            [03. Friction-Free CTA Anchor]
                          </span>
                          <div className="p-2.5 bg-emerald-500 text-slate-950 font-extrabold rounded-lg text-center shadow-glow-emerald">
                            Get Your Funnel Audit & Sprint Architecture Plan →
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="p-6 bg-rose-950/20 border border-rose-500/30 rounded-lg text-slate-400 space-y-3">
                        <div className="text-rose-400 font-bold uppercase text-[11px]">
                          ⚠️ Generic Low-Converting Copy (Typical Waste):
                        </div>
                        <p className="italic text-slate-300">
                          &ldquo;We provide high quality e-commerce development and marketing services. Our team builds websites for all business sizes. Contact us today to find out more.&rdquo;
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Result: Vague positioning, zero psychological tension, no quantifiable proof, resulting in sub-1.2% conversion and wasted ad spend.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Headline Readability</div>
                      <div className="text-emerald-400 font-bold mt-0.5">Grade 9 (Clear)</div>
                    </div>
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Intent Alignment</div>
                      <div className="text-emerald-400 font-bold mt-0.5">98.4% Match</div>
                    </div>
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">CTR Lift Expectation</div>
                      <div className="text-emerald-400 font-bold mt-0.5">+42% Average</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Visual Component 2: Custom Landing Page Design & Deployment */}
              {activeDeliverable === 1 && (
                <div className="space-y-5 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                        DELIVERABLE 02 • ENGINEERING
                      </span>
                      <h4 className="text-base font-bold text-white mt-0.5">
                        High-Converting UI/UX with 100/100 Core Web Vitals
                      </h4>
                    </div>
                    {/* Viewport switch */}
                    <div className="flex items-center space-x-1.5 bg-[#080c14] p-1 rounded-lg border border-slate-800">
                      <button
                        onClick={() => setViewportMode("desktop")}
                        className={`p-1.5 rounded text-xs transition-colors ${
                          viewportMode === "desktop" ? "bg-slate-800 text-emerald-400" : "text-slate-400 hover:text-white"
                        }`}
                        title="Desktop Preview"
                      >
                        <Monitor className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setViewportMode("mobile")}
                        className={`p-1.5 rounded text-xs transition-colors ${
                          viewportMode === "mobile" ? "bg-slate-800 text-emerald-400" : "text-slate-400 hover:text-white"
                        }`}
                        title="Mobile Preview"
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Browser Mockup */}
                  <div className="bg-[#090d16] rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
                    <div className="bg-[#0e1422] px-3.5 py-2 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono">
                      <div className="flex items-center space-x-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                      </div>
                      <span className="text-slate-400">https://growth-sprint.brand.com/special-offer</span>
                      <span className="text-emerald-400 font-bold">0.68s LCP</span>
                    </div>

                    <div className={`p-4 transition-all ${viewportMode === "mobile" ? "max-w-xs mx-auto border-x border-slate-800" : ""}`}>
                      <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/30 p-4 rounded-lg border border-emerald-500/20 text-center space-y-2">
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 uppercase">
                          VIP GTM LAUNCH OFFER
                        </span>
                        <div className="text-xs sm:text-sm font-bold text-white leading-tight">
                          Scale Your E-Commerce Revenue in 14 Days
                        </div>
                        <p className="text-[10px] text-slate-400">
                          High-converting layout with biometric 1-tap checkout integration.
                        </p>
                        <button className="w-full py-1.5 bg-emerald-500 text-slate-950 font-bold text-[11px] rounded shadow-glow-emerald">
                          Claim GTM Architecture Plan
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#0b101c] p-3 rounded-xl border border-slate-800 grid grid-cols-4 gap-2 text-center text-xs font-mono">
                    <div>
                      <div className="text-slate-500 text-[10px]">Performance</div>
                      <div className="text-emerald-400 font-bold">100 / 100</div>
                    </div>
                    <div>
                      <div className="text-slate-500 text-[10px]">Accessibility</div>
                      <div className="text-emerald-400 font-bold">100 / 100</div>
                    </div>
                    <div>
                      <div className="text-slate-500 text-[10px]">Best Practices</div>
                      <div className="text-emerald-400 font-bold">100 / 100</div>
                    </div>
                    <div>
                      <div className="text-slate-500 text-[10px]">SEO Score</div>
                      <div className="text-emerald-400 font-bold">100 / 100</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Visual Component 3: Lead-Capture & CRM Integration */}
              {activeDeliverable === 2 && (
                <div className="space-y-5 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                        DELIVERABLE 03 • CRM AUTOMATION
                      </span>
                      <h4 className="text-base font-bold text-white mt-0.5">
                        Sub-50ms Webhook Sync & Automatic Lead Enrichment
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                      HubSpot / Klaviyo Sync
                    </span>
                  </div>

                  {/* Interactive Lead Simulation */}
                  <div className="bg-[#0b101c] border border-slate-800 rounded-xl p-4 space-y-3 font-mono text-xs">
                    <div className="text-slate-300 text-xs font-semibold flex items-center justify-between">
                      <span>Simulate Interactive Ingestion:</span>
                      <span className="text-emerald-400 text-[10px]">34ms Execution Time</span>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="email"
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        className="flex-grow bg-[#070b13] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                        placeholder="Enter email to simulate sync..."
                      />
                      <button
                        onClick={() => {
                          setSimulatedLeadSubmitted(true);
                          setTimeout(() => setSimulatedLeadSubmitted(false), 2500);
                        }}
                        className="px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-glow-emerald transition-all"
                      >
                        {simulatedLeadSubmitted ? "Dispatched!" : "Test Webhook"}
                      </button>
                    </div>

                    {/* Telemetry Payload Stream */}
                    <div className="bg-[#060911] border border-slate-800/80 rounded-lg p-3 text-[11px] space-y-1.5 text-slate-400">
                      <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Payload Enriched & Synchronized:</span>
                      </div>
                      <div className="text-slate-300 pl-4 border-l border-emerald-500/40">
                        <div>{`"email": "${leadEmail}",`}</div>
                        <div>{`"lead_score": 92, "source": "GTM_Landing_Page",`}</div>
                        <div>{`"crm_routing": "HubSpot_Enterprise_Pipeline",`}</div>
                        <div>{`"slack_alert_dispatched": true, "latency": "34ms"`}</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs font-mono text-center">
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Spam Filter Gate</div>
                      <div className="text-emerald-400 font-bold mt-0.5">100% Cleaned</div>
                    </div>
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Instant SMS/Email</div>
                      <div className="text-emerald-400 font-bold mt-0.5">&lt; 3.0s Trigger</div>
                    </div>
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Data Loss Risk</div>
                      <div className="text-emerald-400 font-bold mt-0.5">0.00% Idempotent</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Visual Component 4: Conversion Pixel Configuration & Server-Side Tracking */}
              {activeDeliverable === 3 && (
                <div className="space-y-5 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                        DELIVERABLE 04 • ATTRIBUTION
                      </span>
                      <h4 className="text-base font-bold text-white mt-0.5">
                        Meta CAPI + Google sGTM Server-Side Container
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                      EMQ Score: 9.6 / 10
                    </span>
                  </div>

                  {/* Dual Tracking Topology Graphic */}
                  <div className="bg-[#0b101c] border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-3">
                    <div className="text-slate-300 text-xs font-semibold">
                      Dual Ingestion Architecture (Client + Server Deduplication):
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-[11px]">
                      <div className="bg-[#080d16] p-3 rounded-lg border border-slate-800">
                        <div className="text-slate-500 text-[10px]">Client Browser</div>
                        <div className="text-white font-bold mt-1">1st-Party Domain</div>
                        <span className="text-emerald-400 text-[9px]">Event Emitted</span>
                      </div>
                      <div className="bg-[#0e1628] p-3 rounded-lg border border-emerald-500/40 shadow-inner">
                        <div className="text-emerald-400 text-[10px]">Edge sGTM Container</div>
                        <div className="text-emerald-300 font-bold mt-1">Cloud Run / Workers</div>
                        <span className="text-cyan-400 text-[9px]">Cookie Preserved (ITP Safe)</span>
                      </div>
                      <div className="bg-[#080d16] p-3 rounded-lg border border-slate-800">
                        <div className="text-slate-500 text-[10px]">Ad Networks</div>
                        <div className="text-white font-bold mt-1">Meta CAPI + GA4</div>
                        <span className="text-emerald-400 text-[9px]">Deduplicated 100%</span>
                      </div>
                    </div>

                    <div className="bg-[#070a12] p-2.5 rounded border border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-300">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        Immune to iOS 14.5+ Safari ITP & Ad-Blockers
                      </span>
                      <span className="text-emerald-400 font-bold">+28% Recovered Attributed Revenue</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Data Layer Accuracy</div>
                      <div className="text-emerald-400 font-bold mt-0.5">100% Verified</div>
                    </div>
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Event Match Quality</div>
                      <div className="text-emerald-400 font-bold mt-0.5">9.6 / 10 (Great)</div>
                    </div>
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Signal Latency</div>
                      <div className="text-emerald-400 font-bold mt-0.5">&lt; 45ms</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Visual Component 5: A/B Test Readiness & Experimentation Architecture */}
              {activeDeliverable === 4 && (
                <div className="space-y-5 animate-in fade-in duration-300">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                        DELIVERABLE 05 • EXPERIMENTATION
                      </span>
                      <h4 className="text-base font-bold text-white mt-0.5">
                        Zero-Flicker Edge Middleware A/B Split Testing
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                      Statistical Confidence: 99.8%
                    </span>
                  </div>

                  {/* Interactive Traffic Split Slider */}
                  <div className="bg-[#0b101c] border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-3">
                    <div className="flex justify-between items-center text-xs text-slate-300">
                      <span>Interactive Traffic Allocation:</span>
                      <span className="text-emerald-400 font-bold">
                        {testSplit}% Variant A / {100 - testSplit}% Variant B
                      </span>
                    </div>

                    <input
                      type="range"
                      min="10"
                      max="90"
                      value={testSplit}
                      onChange={(e) => setTestSplit(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer"
                    />

                    {/* Split Comparison Cards */}
                    <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                      <div className="bg-[#080d16] p-3 rounded-lg border border-slate-800">
                        <div className="text-slate-400 text-[10px]">Variant A (Control)</div>
                        <div className="text-slate-200 font-bold mt-1">2.1% Conversion</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">Standard Headline</div>
                      </div>

                      <div className="bg-[#0a1424] p-3 rounded-lg border border-emerald-500/40">
                        <div className="text-emerald-400 text-[10px] font-bold">Variant B (Engineered)</div>
                        <div className="text-emerald-300 font-bold mt-1 text-sm">3.7% Conversion</div>
                        <div className="text-[10px] text-emerald-400 font-semibold mt-0.5">
                          +34.2% Conversion Lift
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Flicker / Layout Shift</div>
                      <div className="text-emerald-400 font-bold mt-0.5">0ms (Zero Flicker)</div>
                    </div>
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Edge Routing PoPs</div>
                      <div className="text-emerald-400 font-bold mt-0.5">310+ Global Nodes</div>
                    </div>
                    <div className="p-2 bg-[#090d16] rounded border border-slate-800">
                      <div className="text-slate-400 text-[10px]">Sample Size Needed</div>
                      <div className="text-emerald-400 font-bold mt-0.5">Achieved in 10d</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Funnel ROI & Conversion Lift Simulator */}
        <div className="glass-panel rounded-2xl border border-slate-800/90 p-6 sm:p-8 mb-20 relative overflow-hidden">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-mono uppercase text-emerald-400 font-bold px-2.5 py-0.5 rounded bg-emerald-950 border border-emerald-800">
              INTERACTIVE ROI SIMULATOR
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
              Model Your Projected Funnel Revenue Lift
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Adjust your monthly traffic, current conversion rate, and average deal/order value to simulate the revenue expansion generated by our 14-day Sprint.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Sliders Column */}
            <div className="lg:col-span-7 space-y-5">
              {/* Slider 1: Traffic */}
              <div className="bg-[#0b101c] p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Monthly Landing Page Visitors:</span>
                  <span className="text-emerald-400 font-bold">{monthlyTraffic.toLocaleString()} visitors</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="150000"
                  step="5000"
                  value={monthlyTraffic}
                  onChange={(e) => setMonthlyTraffic(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Slider 2: Current Conversion Rate */}
              <div className="bg-[#0b101c] p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Current Conversion Rate:</span>
                  <span className="text-white font-bold">{currentConversionRate}%</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.1"
                  value={currentConversionRate}
                  onChange={(e) => setCurrentConversionRate(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Slider 3: Average Order Value / Deal Size */}
              <div className="bg-[#0b101c] p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Average Order Value (AOV) / Customer Value:</span>
                  <span className="text-emerald-400 font-bold">${averageOrderValue}</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="500"
                  step="10"
                  value={averageOrderValue}
                  onChange={(e) => setAverageOrderValue(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Output Projection Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#0c1424] to-[#080d16] border border-emerald-500/40 rounded-2xl p-6 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-3">
                <span>SIMULATED OUTCOME</span>
                <span className="text-emerald-400 font-bold">+1.6% Conversion Lift</span>
              </div>

              <div>
                <div className="text-xs text-slate-400">Projected Incremental Monthly Revenue:</div>
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono tracking-tight mt-1">
                  +${monthlyIncrementalRevenue.toLocaleString()}
                  <span className="text-xs text-slate-400 font-normal"> / month</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-1 font-mono">
                  Annualized Growth: <strong className="text-white">+${(monthlyIncrementalRevenue * 12).toLocaleString()} / year</strong>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Current Monthly Pipeline:</span>
                  <span className="text-slate-200">${currentRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-emerald-400">
                  <span>Sprint Optimized Pipeline:</span>
                  <span className="font-bold">${projectedRevenue.toLocaleString()}</span>
                </div>
              </div>

              <a
                href="#contact"
                className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-glow-emerald flex items-center justify-center gap-2 transition-all"
              >
                <span>Deploy Full-Stack Growth Sprint</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* 14-Day Rapid Deployment Sprint Timeline */}
        <div className="mb-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono uppercase text-emerald-400 font-bold px-2.5 py-0.5 rounded bg-emerald-950 border border-emerald-800">
              SPRINT PHASES
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
              14-Day Rapid Execution Roadmap
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              From blank canvas to live, high-converting revenue infrastructure in two weeks flat.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                phase: "PHASE 01 • DAYS 1–3",
                title: "Copywriting & Architecture",
                desc: "Customer persona analysis, objection matrix, PAS structural copywriting, and wireframe hierarchy.",
                icon: FileText,
                badge: "Copy & Positioning",
              },
              {
                phase: "PHASE 02 • DAYS 4–7",
                title: "UI/UX Design & Mockups",
                desc: "High-end Fintech/E-com dark aesthetic design, mobile ergonomics, micro-interactions, and visual proof assets.",
                icon: Monitor,
                badge: "Visual Polish",
              },
              {
                phase: "PHASE 03 • DAYS 8–11",
                title: "Next.js & CRM Engineering",
                desc: "App Router development, sub-800ms performance tuning, HubSpot/Klaviyo webhook routing, and Meta CAPI integration.",
                icon: Cpu,
                badge: "Full-Stack Dev",
              },
              {
                phase: "PHASE 04 • DAYS 12–14",
                title: "A/B Testing & Go-Live",
                desc: "Edge-middleware A/B variant harness setup, end-to-end attribution testing, DNS rollout, and live ad traffic launch.",
                icon: Rocket,
                badge: "Production Launch",
              },
            ].map((step, sIdx) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={sIdx}
                  className="bg-[#090d16] border border-slate-800/90 rounded-2xl p-5 flex flex-col justify-between hover:border-emerald-500/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">
                        {step.phase}
                      </span>
                      <div className="p-1.5 rounded-lg bg-slate-800 text-slate-300">
                        <StepIcon className="w-3.5 h-3.5" />
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1.5">{step.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-500">Deliverable:</span>
                    <span className="text-emerald-400 font-semibold">{step.badge}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
