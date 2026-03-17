"use client";

import { Zap, Upload, Github } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center px-[100px] py-[60px] gap-10">
      {/* Badge */}
      <div className="flex items-center gap-1.5 rounded-full border border-[#7C3AED40] bg-[#7C3AED18] px-3.5 py-1.5">
        <Zap className="h-[13px] w-[13px] text-[#A78BFA]" />
        <span className="text-xs font-medium text-[#A78BFA]">
          Free &amp; Open Source &middot; 30+ Template Styles
        </span>
      </div>

      {/* Title */}
      <h1 className="max-w-[900px] text-center text-[60px] font-bold leading-[1.12] text-white">
        One Screenshot.
        <br />
        Every Platform.
        <br />
        30+ Pro Styles.
      </h1>

      {/* Subtitle */}
      <p className="max-w-[780px] text-center text-lg leading-[1.6] text-text-secondary">
        Upload your app screenshot, instantly generate App Store sets, social
        media graphics, Product Hunt galleries, and more. Tilted 3D,
        split-screen, zoom details — all covered.
      </p>

      {/* CTA Row */}
      <div className="flex items-center gap-3.5">
        <Link
          href="/app"
          className="flex items-center gap-2 rounded-[10px] bg-accent px-8 py-4 text-base font-semibold text-white shadow-[0_4px_20px_rgba(124,58,237,0.3)] hover:bg-accent-hover transition-colors"
        >
          <Upload className="h-[18px] w-[18px]" />
          <span>Upload Screenshot</span>
        </Link>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-[10px] border border-[#FFFFFF18] bg-[#FFFFFF08] px-7 py-4 text-base font-medium text-[#D1D5DB] hover:bg-[#FFFFFF12] transition-colors"
        >
          <Github className="h-[18px] w-[18px]" />
          <span>Star on GitHub</span>
        </a>
      </div>

      {/* Style Showcase - 5 cards */}
      <div className="flex w-full max-w-[1100px] gap-5 h-[280px]">
        {/* 3D Tilted */}
        <div className="flex-1 flex flex-col items-center justify-center gap-3 rounded-[14px] bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] overflow-hidden">
          <div className="w-[100px] h-[180px] bg-white rounded-[14px] rotate-[15deg] shadow-[8px_12px_30px_rgba(0,0,0,0.25)] p-1 flex flex-col gap-0.5">
            <div className="w-full h-2 bg-[#E5E7EB] rounded" />
            <div className="flex-1 w-full bg-[#F3F4F6] rounded" />
          </div>
          <span className="text-xs font-semibold text-white/80">3D Tilted</span>
        </div>

        {/* Split Screen */}
        <div className="flex-1 flex flex-col items-center justify-center rounded-[14px] bg-[#1E1B4B] overflow-hidden relative">
          <div className="flex w-full h-full">
            <div className="flex-1 bg-[#0F172A] flex items-center justify-center">
              <div className="w-[80px] h-[140px] rounded-[10px] bg-[#1E293B] border border-[#334155]" />
            </div>
            <div className="flex-1 bg-[#F8FAFC] flex items-center justify-center">
              <div className="w-[80px] h-[140px] rounded-[10px] bg-[#E2E8F0] border border-[#CBD5E1]" />
            </div>
          </div>
          <span className="absolute bottom-4 text-xs font-semibold text-white/80">Split</span>
        </div>

        {/* Zoom Detail */}
        <div className="flex-1 flex flex-col items-center justify-center gap-2 rounded-[14px] bg-[#0C4A6E] overflow-hidden">
          <div className="relative w-[160px] h-[110px] bg-[#164E63] rounded-md border border-[#22D3EE30]">
            <div className="absolute right-[10px] top-5 w-[50px] h-[40px] rounded border-[1.5px] border-[#22D3EE] bg-[#22D3EE15]" />
          </div>
          <div className="w-[60px] h-[60px] rounded-full bg-[#083344] border-2 border-[#22D3EE] flex items-center justify-center">
            <svg className="w-5 h-5 text-[#22D3EE]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <span className="text-xs font-semibold text-white/80">Zoom Detail</span>
        </div>

        {/* Dual Phone */}
        <div className="flex-1 flex flex-col items-center justify-center rounded-[14px] bg-gradient-to-br from-[#DC2626] to-[#F59E0B] overflow-hidden">
          <div className="flex items-center justify-center flex-1">
            <div className="w-[80px] h-[150px] bg-white rounded-xl shadow-[4px_6px_16px_rgba(0,0,0,0.2)] p-[3px] flex flex-col gap-0.5 -mr-[10px] relative z-10">
              <div className="w-full h-1.5 bg-[#F3F4F6] rounded" />
              <div className="flex-1 w-full bg-[#F9FAFB] rounded" />
            </div>
            <div className="w-[80px] h-[150px] bg-white rounded-xl shadow-[4px_6px_16px_rgba(0,0,0,0.2)] p-[3px] flex flex-col gap-0.5">
              <div className="w-full h-1.5 bg-[#F3F4F6] rounded" />
              <div className="flex-1 w-full bg-[#F9FAFB] rounded" />
            </div>
          </div>
          <span className="text-xs font-semibold text-white/80 pb-4">Dual</span>
        </div>

        {/* Multi Device */}
        <div className="flex-1 flex flex-col items-center justify-center gap-2 rounded-[14px] bg-[#14532D] overflow-hidden px-4">
          <div className="flex items-end gap-2">
            <div className="w-[120px] h-[80px] bg-[#1E293B] rounded border border-[#334155] shadow-[0_4px_12px_rgba(0,0,0,0.2)]" />
            <div className="w-[50px] h-[70px] bg-[#1E293B] rounded border border-[#334155]" />
            <div className="w-[32px] h-[60px] bg-[#1E293B] rounded-md border border-[#334155]" />
          </div>
          <span className="text-xs font-semibold text-white/80">Multi</span>
        </div>
      </div>
    </section>
  );
}
