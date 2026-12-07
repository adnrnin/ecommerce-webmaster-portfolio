"use client";

import React from "react";
import { CONTRA_SERVICES_LIST } from "@/src/data/contraCatalog";
import { Clock, CheckCircle2, ArrowUpRight, Sparkles, SlidersHorizontal } from "lucide-react";

export const FixedScopeServices: React.FC = () => {
  return (
    <section
      id="services"
      className="py-24 bg-[#080b11] border-t border-slate-900 relative overflow-hidden"
    >
      <div className="absolute bottom-10 right-1/4 w-[480px] h-[280px] bg-indigo-500/5 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>PRODUCTIZED ENGINEERING &amp; GROWTH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Fixed-Scope Sprints &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Architecture Builds
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
            Transparent pricing, guaranteed delivery timelines, and senior-only execution via
            Contra.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CONTRA_SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                {/* Timeline Badge + Price Tag */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{service.timeline}</span>
                  </span>

                  <span className="font-mono text-base font-extrabold px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-400">
                    {service.price}
                  </span>
                </div>

                {/* Title & Summary */}
                <h3 className="text-xl font-bold text-white tracking-tight leading-snug mb-2.5">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed mb-5">
                  {service.summary}
                </p>

                {/* Deliverables Checklist */}
                <ul className="space-y-2.5 mb-6">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={service.contraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-glow-emerald hover:shadow-glow-emerald-lg transition-all"
                >
                  <span>Book on Contra →</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href="#inquiry"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-xs transition-colors"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Custom Scope</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
