"use client";

import { Search } from "lucide-react";

export default function TemplateShowcase() {
  return (
    <section className="flex flex-col items-center gap-12 bg-bg-panel px-[100px] py-20">
      {/* Badge */}
      <div className="rounded-full bg-[#A855F718] px-3.5 py-1.5">
        <span className="text-xs font-bold tracking-[2px] text-[#A855F7]">
          TEMPLATE STYLES
        </span>
      </div>

      {/* Title */}
      <h2 className="text-[42px] font-bold text-white text-center">
        30+ Pro Composition Styles
      </h2>

      {/* Subtitle */}
      <p className="max-w-[700px] text-center text-[17px] text-text-secondary">
        From tilted 3D mockups to split-screen comparisons, zoom details to
        floating UI — pick the perfect style for your story.
      </p>

      {/* Grid 2 rows x 4 columns */}
      <div className="flex w-full max-w-[1100px] flex-col gap-4">
        {/* Row 1 */}
        <div className="grid grid-cols-4 gap-4 h-[220px]">
          {/* 3D Tilted */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-[14px] bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] overflow-hidden">
            <div className="w-[80px] h-[140px] bg-white rounded-lg rotate-[15deg]" />
            <span className="text-sm font-semibold text-white">3D Tilted</span>
          </div>

          {/* Split Screen */}
          <div className="flex flex-col items-center justify-center gap-2 rounded-[14px] bg-[#1E1B4B] overflow-hidden">
            <div className="flex items-center gap-1">
              <div className="w-[40px] h-[70px] rounded-md bg-[#1E293B] border border-[#334155]" />
              <div className="w-[40px] h-[70px] rounded-md bg-[#E2E8F0] border border-[#CBD5E1]" />
            </div>
            <span className="text-sm font-semibold text-white">
              Split Screen
            </span>
          </div>

          {/* Zoom Detail */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-[14px] bg-[#0C4A6E] overflow-hidden">
            <Search className="h-8 w-8 text-[#22D3EE]" />
            <span className="text-sm font-semibold text-white">
              Zoom Detail
            </span>
          </div>

          {/* Dual Phone */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-[14px] bg-gradient-to-br from-[#DC2626] to-[#F59E0B] overflow-hidden">
            <div className="flex items-center gap-1">
              <div className="w-[40px] h-[70px] rounded-md bg-white shadow-md" />
              <div className="w-[40px] h-[70px] rounded-md bg-white shadow-md" />
            </div>
            <span className="text-sm font-semibold text-white">
              Dual Phone
            </span>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-4 gap-4 h-[220px]">
          {/* Multi Device */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-[14px] bg-[#14532D] overflow-hidden">
            <div className="flex items-end gap-1.5">
              <div className="w-[50px] h-[35px] rounded-sm bg-[#1E293B] border border-[#334155]" />
              <div className="w-[30px] h-[30px] rounded-sm bg-[#1E293B] border border-[#334155]" />
              <div className="w-[20px] h-[28px] rounded-sm bg-[#1E293B] border border-[#334155]" />
            </div>
            <span className="text-sm font-semibold text-white">
              Multi Device
            </span>
          </div>

          {/* Hero + Text */}
          <div className="flex flex-col items-center justify-center gap-2 rounded-[14px] bg-[#F8F8FF] overflow-hidden">
            <span className="text-xs font-bold text-[#1A1A2E]">
              Your App Title
            </span>
            <div className="w-[100px] h-[60px] rounded-md bg-[#E2E8F0]" />
            <span className="text-sm font-semibold text-[#1A1A2E]">
              Hero + Text
            </span>
          </div>

          {/* Floating UI */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-[14px] bg-gradient-to-b from-[#312E81] to-[#1E1B4B] overflow-hidden">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-[80px] h-[10px] rounded bg-[#FFFFFF20]" />
              <div className="w-[60px] h-[10px] rounded bg-[#FFFFFF15]" />
              <div className="w-[70px] h-[10px] rounded bg-[#FFFFFF10]" />
            </div>
            <span className="text-sm font-semibold text-white">
              Floating UI
            </span>
          </div>

          {/* 3D Exploded */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-[14px] bg-[#0F172A] overflow-hidden">
            <div className="flex flex-col items-center gap-2">
              <div className="w-[70px] h-[12px] rounded bg-[#334155]" />
              <div className="w-[70px] h-[12px] rounded bg-[#1E293B]" />
              <div className="w-[70px] h-[12px] rounded bg-[#0F172A] border border-[#334155]" />
            </div>
            <span className="text-sm font-semibold text-white">
              3D Exploded
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
