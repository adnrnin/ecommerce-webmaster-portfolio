"use client";

import React, { useState, useEffect } from "react";
import { CONTRA_PRODUCTS_LIST, ContraProduct } from "@/src/data/contraCatalog";
import {
  Terminal,
  CheckCircle2,
  ArrowUpRight,
  FolderTree,
  FileCode2,
  ShieldCheck,
  X,
  Package,
} from "lucide-react";

export const DigitalProducts: React.FC = () => {
  const [inspectedProduct, setInspectedProduct] = useState<ContraProduct | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInspectedProduct(null);
      }
    };
    if (inspectedProduct) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [inspectedProduct]);

  return (
    <section
      id="products"
      className="py-24 bg-[#0A0D14] border-t border-slate-900 relative overflow-hidden"
    >
      {/* Subtle Background Glow & Grid */}
      <div className="absolute top-20 left-1/3 w-[520px] h-[300px] bg-emerald-500/5 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium mb-4">
            <Package className="w-3.5 h-3.5" />
            <span>PRODUCTION CODEBASES &amp; COMMERCIAL ENGINES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Deploy Battle-Tested{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Commerce &amp; Edge Engines
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
            Skip months of boilerplate engineering. Purchase complete, production-hardened
            TypeScript architectures with commercial licenses—instant checkout &amp; download via
            Contra.
          </p>
        </div>

        {/* 5-Card Responsive Bento Grid: 3 cols top row, 2 wider cols bottom row on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {CONTRA_PRODUCTS_LIST.map((product, index) => {
            const colSpanClass = index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <article
                key={product.id}
                className={`${colSpanClass} glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden`}
              >
                <div>
                  {/* Terminal Telemetry Header + Price Badge */}
                  <div className="flex items-center justify-between gap-3 mb-4 bg-[#070a10] border border-slate-800/90 rounded-lg px-3 py-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="font-mono text-[11px] text-slate-300 truncate">
                        {product.terminalCommand}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-extrabold px-2.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-400">
                      {product.price}
                    </span>
                  </div>

                  {/* Product Title & Summary */}
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2.5">
                    {product.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed mb-5">
                    {product.summary}
                  </p>

                  {/* 3 Deliverable Bullets */}
                  <ul className="space-y-2 mb-5">
                    {product.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-800/80 space-y-4">
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {product.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <a
                      href={product.contraUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-glow-emerald hover:shadow-glow-emerald-lg transition-all"
                    >
                      <span>{`Buy Now • ${product.price} →`}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setInspectedProduct(product)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-xs transition-colors"
                    >
                      <FolderTree className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Inspect Files</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Inspect Files & License Modal */}
      {inspectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            onClick={() => setInspectedProduct(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <div className="relative w-full max-w-2xl bg-[#090d16] border border-slate-700/80 rounded-2xl shadow-2xl shadow-emerald-950/30 overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="bg-[#0e1424] px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <Package className="w-3.5 h-3.5" />
                  <span>{inspectedProduct.packageZipName}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                  {inspectedProduct.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setInspectedProduct(null)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                aria-label="Close file inspector"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-sm">
              <div>
                <div className="text-xs font-mono uppercase text-slate-400 mb-2.5 flex items-center gap-1.5">
                  <FolderTree className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Included Starter Codebase Tree</span>
                </div>
                <div className="bg-[#060910] border border-slate-800 rounded-xl divide-y divide-slate-800/80">
                  {inspectedProduct.files.map((file) => (
                    <div
                      key={file.path}
                      className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
                        <FileCode2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span>{file.path}</span>
                      </div>
                      <span className="text-[11px] text-slate-400 sm:text-right">
                        {file.description}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Commercial License Summary */}
              <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-emerald-400 font-bold mb-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Commercial License Summary</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {inspectedProduct.licenseSummary}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-[#0e1424] px-6 py-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs font-mono text-slate-400">
                Instant ZIP download &amp; license key via Contra
              </span>
              <a
                href={inspectedProduct.contraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-glow-emerald transition-all"
              >
                <span>{`Buy Now • ${inspectedProduct.price} →`}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
