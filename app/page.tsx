import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { GrowthSprint } from "@/components/GrowthSprint";
import { CaseStudies } from "@/components/CaseStudies";
import { DigitalProducts } from "@/components/DigitalProducts";
import { TypeFoundry } from "@/components/TypeFoundry";
import { FixedScopeServices } from "@/components/FixedScopeServices";
import { TechStack } from "@/components/TechStack";
import { PerformanceBento } from "@/components/PerformanceBento";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#080b11] text-slate-100 flex flex-col relative">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <div className="flex-grow">
        {/* 1. Hero with Value Prop & KPI Stats Ticker */}
        <Hero />

        {/* 2. Full-Stack Growth Sprint: High-Converting Landing Page & Funnel Setup */}
        <GrowthSprint />

        {/* 3. Featured E-Commerce Case Studies with Procedural UI Mockups */}
        <CaseStudies />

        {/* 4. Production Digital Products & Engines */}
        <DigitalProducts />

        {/* 5. Niall.M Type Foundry */}
        <TypeFoundry />

        {/* 6. Fixed-Scope Engineering Services */}
        <FixedScopeServices />

        {/* 6. E-Commerce Architecture & Tech Stack Showcase */}
        <TechStack />

        {/* 5. Performance Bento Grid */}
        <PerformanceBento />

        {/* 6. Contact & Scoped Project Inquiry */}
        <ContactSection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
