"use client";

import React, { useState } from "react";
import { CONTRA_TYPE_FOUNDRY, TYPE_FOUNDRY_FONTS } from "@/src/data/contraCatalog";
import { Type, Sparkles, ArrowUpRight, SlidersHorizontal, Terminal } from "lucide-react";

const SAMPLE_PRESETS = [
  {
    label: "Headline",
    text: "ARCHITECTING SUB-SECOND COMMERCE • 0123456789",
  },
  {
    label: "UI Telemetry",
    text: "LCP 0.82s • RISK SCORE 12/100 • 99.99% SLA",
  },
  {
    label: "Alphabet & Numerals",
    text: "ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789",
  },
];

export const TypeFoundry: React.FC = () => {
  const [previewText, setPreviewText] = useState<string>(
    "ARCHITECTING SUB-SECOND COMMERCE • 0123456789"
  );
  const [fontSize, setFontSize] = useState<number>(36);

  return (
    <section
      id="type-foundry"
      className="py-24 bg-[#0A0D14] border-t border-slate-900 relative overflow-hidden"
    >
      <div className="absolute top-24 right-1/4 w-[520px] h-[300px] bg-emerald-500/5 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium mb-4">
            <Type className="w-3.5 h-3.5" />
            <span>NIALL.M TYPE FOUNDRY • COMMERCIAL TYPEFACES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Original Display &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              UI Typography
            </span>{" "}
            for Digital Brands
          </h2>

          <p className="text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
            Engineered with precision kerning, desktop (.OTF/.TTF) and webfont (.WOFF2) packages,
            and perpetual commercial licenses—instant download via Contra.
          </p>
        </div>

        {/* A) Featured Studio Bundle Banner */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 mb-8 border border-emerald-500/30 bg-gradient-to-br from-emerald-950/20 via-[#0d1320] to-indigo-950/20 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-[11px] font-mono font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>COMPLETE 5-FONT COLLECTION • BEST VALUE</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Niall.M Type Foundry Bundle — 5 Commercial Display &amp; UI Fonts
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Includes all 5 original typefaces (Vanguard Sans, Naxos Mono, Atelier Stencil, Quantum
              Grid &amp; Bedford Brutal) in Desktop (.OTF, .TTF) and Webfont (.WOFF2 + CSS
              @font-face) formats with a perpetual commercial license.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={CONTRA_TYPE_FOUNDRY.bundle}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-glow-emerald hover:shadow-glow-emerald-lg transition-all"
            >
              <span>Get 5-Font Bundle on Contra →</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* B) Interactive Global Live Type Tester Toolbar */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 mb-8 border border-slate-800/90 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex-1">
              <label
                htmlFor="type-tester-input"
                className="block text-[11px] font-mono uppercase text-slate-400 mb-1.5"
              >
                Live Specimen Tester
              </label>
              <input
                id="type-tester-input"
                type="text"
                value={previewText}
                onChange={(e) => setPreviewText(e.target.value)}
                placeholder="Type custom specimen text..."
                className="w-full bg-[#070a10] border border-slate-800 focus:border-emerald-500/60 rounded-lg px-3.5 py-2.5 text-sm text-white font-mono outline-none transition-colors"
              />
            </div>

            <div className="w-full lg:w-64">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Font Size</span>
                </span>
                <span className="text-emerald-400 font-bold">{fontSize}px</span>
              </div>
              <input
                type="range"
                min={24}
                max={56}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                aria-label="Specimen font size"
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
            <span className="text-[11px] font-mono text-slate-400 mr-1">Presets:</span>
            {SAMPLE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPreviewText(preset.text)}
                className={`px-3 py-1 rounded-md text-xs font-mono border transition-colors ${
                  previewText === preset.text
                    ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-300 font-semibold"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* C) 5 Individual Typeface Specimen Rows */}
        <div className="space-y-5">
          {TYPE_FOUNDRY_FONTS.map((font) => (
            <article
              key={font.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 space-y-5"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg sm:text-xl font-bold text-white">{font.name}</h3>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#070a10] border border-slate-800 text-[11px] font-mono text-slate-300">
                      <Terminal className="w-3 h-3 text-emerald-400" />
                      <span>{font.woff2File}</span>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">{font.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
                    OTF • TTF • WOFF2 • Commercial EULA
                  </span>
                  <a
                    href={font.contraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-glow-emerald transition-all"
                  >
                    <span>Buy Font on Contra →</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Live Specimen Preview */}
              <div className="bg-[#070a10] border border-slate-800/80 rounded-xl px-5 py-6 overflow-x-auto">
                <div
                  className={`${font.specimenClass} text-white leading-tight whitespace-nowrap`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {previewText || "ARCHITECTING SUB-SECOND COMMERCE • 0123456789"}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
