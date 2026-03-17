"use client";

import { useState, useMemo } from "react";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { templates } from "@/lib/canvas/templates";
import { getGradient, gradientToCSS } from "@/lib/backgrounds/gradients";
import {
  Sparkles,
  Github,
  Search,
  LayoutGrid,
  Smartphone,
  Rocket,
  Twitter,
  Globe,
  Monitor,
  Paintbrush,
  Minimize2,
} from "lucide-react";
import { Link } from "@/i18n/navigation";

type FilterId = "all" | "device" | "marketing" | "minimal";

const sceneFilters: { id: FilterId; label: string; count?: string; icon: typeof LayoutGrid }[] = [
  { id: "all", label: "All Templates", count: `${templates.length}`, icon: LayoutGrid },
  { id: "device", label: "Device Mockup", icon: Monitor },
  { id: "marketing", label: "Marketing", icon: Rocket },
  { id: "minimal", label: "Minimal / Clean", icon: Minimize2 },
];

// Map category to tag UI
const categoryMeta: Record<string, { tag: string; tagColor: string; tagBg: string }> = {
  device: { tag: "Device", tagColor: "#A78BFA", tagBg: "#7C3AED20" },
  marketing: { tag: "Marketing", tagColor: "#22D3EE", tagBg: "#06B6D420" },
  minimal: { tag: "Minimal", tagColor: "#34D399", tagBg: "#10B98120" },
};

export default function TemplatesPage() {
  const router = useRouter();
  const t = useTranslations("templates");
  const tNav = useTranslations("nav");
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTemplates = useMemo(() => {
    let result = templates;
    if (activeFilter !== "all") {
      result = result.filter((t) => t.category === activeFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeFilter, searchQuery]);

  const handleUse = (id: string) => {
    router.push(`/app?template=${id}`);
  };

  return (
    <div className="flex flex-col h-screen bg-bg-primary">
      {/* Gallery Nav */}
      <div className="flex items-center justify-between h-12 px-12 bg-bg-panel border-b border-[#FFFFFF0A] shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className="h-[18px] w-[18px] text-[#A78BFA]" />
          <span className="text-[15px] font-bold text-white">ShotMagic</span>
        </div>
        <div className="flex items-center gap-5">
          <Link href="/app" className="text-[13px] text-text-secondary hover:text-white transition-colors">
            {tNav("workspace")}
          </Link>
          <span className="text-[13px] font-semibold text-white">
            {tNav("templates")}
          </span>
          <Link href="/export" className="text-[13px] text-text-secondary hover:text-white transition-colors">
            {tNav("export")}
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[13px] text-text-secondary hover:text-white transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar 220px */}
        <div className="w-[220px] shrink-0 flex flex-col gap-1.5 bg-bg-panel border-r border-[#FFFFFF0A] p-4 overflow-y-auto">
          <span className="text-[10px] font-bold tracking-[1.5px] text-[#FFFFFF40] mb-1">
            {t("byCategory")}
          </span>
          {sceneFilters.map((f) => {
            const isActive = activeFilter === f.id;
            const Icon = f.icon;
            const count = f.id === "all"
              ? templates.length
              : templates.filter((t) => t.category === f.id).length;
            return (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`flex items-center gap-2 h-[30px] px-2.5 rounded-md text-xs transition-colors ${
                  isActive
                    ? "bg-[#7C3AED20] border border-[#7C3AED60] text-[#A78BFA] font-medium"
                    : "bg-[#FFFFFF04] text-text-secondary hover:bg-[#FFFFFF08]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{f.label}</span>
                <span className="ml-auto text-[10px] opacity-50">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main area */}
        <div className="flex-1 flex flex-col gap-4 bg-bg-canvas p-5 overflow-y-auto">
          {/* Title row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-white">
                {activeFilter === "all" ? "All Templates" : sceneFilters.find((f) => f.id === activeFilter)?.label}
              </h2>
              <span className="text-[13px] text-text-secondary">
                {filteredTemplates.length} template{filteredTemplates.length !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="flex items-center gap-2 w-[260px] rounded-[7px] bg-[#FFFFFF08] border border-[#FFFFFF10] px-3 py-[7px]">
              <Search className="h-3.5 w-3.5 text-[#FFFFFF40]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="flex-1 bg-transparent text-xs text-white placeholder-[#FFFFFF30] outline-none"
              />
            </div>
          </div>

          {/* Grid - 3 columns */}
          {filteredTemplates.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-text-secondary">
              <p>{t("noResults")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {filteredTemplates.map((tmpl) => {
                const gradient = getGradient(tmpl.background.defaultGradient);
                const bgCSS = gradientToCSS(gradient);
                const meta = categoryMeta[tmpl.category] ?? categoryMeta.device;

                return (
                  <button
                    key={tmpl.id}
                    onClick={() => handleUse(tmpl.id)}
                    className="flex flex-col rounded-xl border border-[#FFFFFF0A] bg-[#FFFFFF06] overflow-hidden hover:border-[#7C3AED40] transition-colors group"
                  >
                    {/* Preview area - gradient background */}
                    <div
                      className="h-40 flex items-center justify-center relative"
                      style={{ background: bgCSS }}
                    >
                      {/* Simple device silhouette based on template */}
                      {tmpl.device2 ? (
                        <div className="flex gap-2">
                          <div className="w-8 h-14 bg-white/80 rounded-md shadow-lg" />
                          <div className="w-8 h-14 bg-white/80 rounded-md shadow-lg" />
                        </div>
                      ) : tmpl.device.perspective ? (
                        <div
                          className="w-[55px] h-[100px] bg-white/90 rounded-[10px] shadow-[4px_8px_20px_rgba(0,0,0,0.25)]"
                          style={{
                            transform: `perspective(${tmpl.device.perspective.perspective}px) rotateX(${tmpl.device.perspective.rotateX}deg) rotateY(${tmpl.device.perspective.rotateY}deg)`,
                          }}
                        />
                      ) : tmpl.text.position === "left" ? (
                        <div className="flex items-center gap-3 px-4">
                          <div className="flex flex-col gap-1">
                            <div className="w-16 h-2 bg-white/70 rounded" />
                            <div className="w-10 h-1.5 bg-white/40 rounded" />
                          </div>
                          <div className="w-10 h-[72px] bg-white/80 rounded-md shadow-lg" />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5">
                          <div className="w-16 h-2 bg-white/60 rounded" />
                          <div className="w-10 h-[72px] bg-white/80 rounded-md shadow-lg" />
                        </div>
                      )}
                    </div>
                    {/* Info */}
                    <div className="flex items-center justify-between px-3.5 py-2.5">
                      <div className="flex flex-col items-start gap-0.5">
                        <span className="text-[13px] font-medium text-white">
                          {tmpl.name}
                        </span>
                        <span className="text-[10px] text-text-secondary">
                          {tmpl.description}
                        </span>
                      </div>
                      <span
                        className="text-[10px] px-2 py-0.5 rounded-full shrink-0"
                        style={{
                          color: meta.tagColor,
                          backgroundColor: meta.tagBg,
                        }}
                      >
                        {meta.tag}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
