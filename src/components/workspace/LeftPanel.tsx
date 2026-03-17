"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useProjectStore } from "@/store/useProjectStore";
import { templates } from "@/lib/canvas/templates";
import { getPlatform } from "@/lib/export/platforms";
import { Smartphone, Twitter, Camera, Search, Layers, LayoutGrid, MonitorSmartphone, Sparkles } from "lucide-react";

const platformItems = [
  { id: "appStoreIPhone69", label: "App Store (iOS)", icon: Smartphone, w: 1320, h: 2868 },
  { id: "googlePlayPhone", label: "Google Play", icon: Smartphone, w: 1080, h: 1920 },
  { id: "twitterX", label: "Twitter / X", icon: Twitter, w: 1200, h: 675 },
  { id: "instagramFeed", label: "Instagram", icon: Camera, w: 1080, h: 1350 },
];

const templateItems = [
  { id: "perspective-3d", name: "3D Tilted", tag: "Device · Popular", previewBg: "linear-gradient(135deg, #7C3AED, #06B6D4)" },
  { id: "front-facing", name: "Split Screen", tag: "Dark/Light · Compare", previewBg: "#1E1B4B" },
  { id: "browser-window", name: "Zoom Detail", tag: "UI Focus · Feature", previewBg: "#0C4A6E", icon: Search },
  { id: "dual-device", name: "Dual Phone", tag: "Side by Side", previewBg: "linear-gradient(135deg, #DC2626, #F59E0B)" },
  { id: "multi-screen", name: "Multi Device", tag: "Cross Platform", previewBg: "#14532D" },
  { id: "hero-banner", name: "Hero + Text", tag: "Marketing", previewBg: "#F8F8FF" },
  { id: "feature-tour", name: "3D Exploded", tag: "Layered · Tech", previewBg: "linear-gradient(135deg, #F97316, #EC4899)", icon: Layers },
  { id: "minimal-clean", name: "Grid Mosaic", tag: "Gallery · Multi", previewBg: "#4338CA", icon: LayoutGrid },
  { id: "gradient-bold", name: "Responsive", tag: "Multi Screen", previewBg: "#0D9488", icon: MonitorSmartphone },
  { id: "dark-mode", name: "Glass Morph", tag: "Modern · Blur", previewBg: "linear-gradient(135deg, #059669, #2563EB)", icon: Sparkles },
];

export default function LeftPanel() {
  const t = useTranslations("workspace");
  const activeTemplateId = useProjectStore((s) => s.activeTemplateId);
  const setActiveTemplate = useProjectStore((s) => s.setActiveTemplate);
  const setCanvasSize = useProjectStore((s) => s.setCanvasSize);
  const [activePlatformId, setActivePlatformId] = useState(platformItems[0].id);

  return (
    <div className="w-[240px] shrink-0 flex flex-col gap-3 bg-bg-panel border-r border-[#FFFFFF0A] p-3 overflow-y-auto">
      {/* TARGET PLATFORM */}
      <span className="text-[10px] font-bold tracking-[1.5px] text-[#FFFFFF40]">
        {t("targetPlatform").toUpperCase()}
      </span>
      {platformItems.map((p) => {
        const isActive = activePlatformId === p.id;
        const Icon = p.icon;
        return (
          <button
            key={p.id}
            onClick={() => {
              setActivePlatformId(p.id);
              setCanvasSize(p.w, p.h);
            }}
            className={`flex items-center gap-2 h-8 px-2.5 rounded-[7px] text-xs transition-colors ${
              isActive
                ? "bg-[#7C3AED20] border border-[#7C3AED60] text-[#A78BFA] font-medium"
                : "bg-[#FFFFFF04] text-text-secondary hover:bg-[#FFFFFF08]"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{p.label}</span>
          </button>
        );
      })}

      {/* Divider */}
      <div className="h-px bg-[#FFFFFF0A]" />

      {/* COMPOSITION STYLE */}
      <span className="text-[10px] font-bold tracking-[1.5px] text-[#FFFFFF40]">
        {t("compositionStyle").toUpperCase()}
      </span>
      <div className="flex flex-col gap-2 overflow-y-auto flex-1">
        {templateItems.map((tmpl) => {
          const isActive = activeTemplateId === tmpl.id;
          return (
            <button
              key={tmpl.id}
              onClick={() => setActiveTemplate(tmpl.id)}
              className={`flex items-center gap-2.5 h-14 px-2.5 rounded-lg transition-colors ${
                isActive
                  ? "bg-[#FFFFFF06] border-[1.5px] border-[#7C3AED60]"
                  : "bg-[#FFFFFF06] border border-transparent hover:bg-[#FFFFFF0A]"
              }`}
            >
              {/* Mini preview */}
              <div
                className="w-11 h-10 rounded-[5px] flex items-center justify-center shrink-0"
                style={{ background: tmpl.previewBg }}
              >
                {tmpl.icon ? (
                  <tmpl.icon className="h-4 w-4 text-white" />
                ) : tmpl.id === "perspective-3d" ? (
                  <div className="w-4 h-7 bg-white rounded rotate-[15deg]" />
                ) : tmpl.id === "front-facing" ? (
                  <div className="flex gap-px">
                    <div className="w-5 h-10 bg-[#0F172A]" />
                    <div className="w-5 h-10 bg-[#F8FAFC]" />
                  </div>
                ) : tmpl.id === "dual-device" ? (
                  <div className="flex gap-0.5">
                    <div className="w-3.5 h-[26px] bg-white rounded" />
                    <div className="w-3.5 h-[26px] bg-white rounded" />
                  </div>
                ) : tmpl.id === "multi-screen" ? (
                  <div className="flex items-end gap-0.5">
                    <div className="w-[22px] h-4 bg-[#1E293B] rounded-sm border border-[#334155]" />
                    <div className="w-2.5 h-3.5 bg-[#1E293B] rounded-sm border border-[#334155]" />
                    <div className="w-[7px] h-3 bg-[#1E293B] rounded-sm border border-[#334155]" />
                  </div>
                ) : tmpl.id === "hero-banner" ? (
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-[8px] font-bold text-[#1A1A2E]">
                      Title
                    </span>
                    <div className="w-7 h-4 bg-[#E2E8F0] rounded" />
                  </div>
                ) : null}
              </div>
              {/* Info */}
              <div className="flex flex-col items-start gap-0.5">
                <span className="text-xs font-medium text-white">
                  {tmpl.name}
                </span>
                <span className="text-[10px] text-text-secondary">
                  {tmpl.tag}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
