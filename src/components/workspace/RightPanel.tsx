"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { useProjectStore } from "@/store/useProjectStore";
import { extractDominantColors } from "@/lib/backgrounds/colorExtractor";
import {
  Smartphone,
  Tablet,
  Laptop,
  Globe,
  Pipette,
  Search,
} from "lucide-react";

const deviceButtons = [
  { id: "iphone16", label: "iPhone", icon: Smartphone },
  { id: "ipad", label: "iPad", icon: Tablet },
  { id: "macbook", label: "MacBook", icon: Laptop },
  { id: "browser", label: "Browser", icon: Globe },
];

const anglePresets = [
  { label: "0°", value: 0 },
  { label: "15°", value: 15 },
  { label: "30°", value: 30 },
  { label: "45°", value: 45 },
];

const gradientSwatches = [
  { id: "g1", start: "#7C3AED", end: "#06B6D4", gradientId: "berry" },
  { id: "g2", start: "#DC2626", end: "#F59E0B", gradientId: null },
  { id: "g3", start: "#0F3443", end: "#34E89E", gradientId: null },
  { id: "g4", start: "#1E1B4B", end: "#7C3AED", gradientId: null },
  { id: "solid-dark", solid: "#0D0D1A" },
  { id: "solid-white", solid: "#FFFFFF" },
] as const;

export default function RightPanel() {
  const t = useTranslations("workspace");
  const store = useProjectStore();
  const [selectedAngle, setSelectedAngle] = useState(15);
  const [activeSwatchId, setActiveSwatchId] = useState("g1");

  const handleAutoExtract = useCallback(async () => {
    if (!store.screenshot) return;
    const [start, end] = await extractDominantColors(store.screenshot);
    store.setCustomGradient(start, end);
    setActiveSwatchId("auto");
  }, [store]);

  return (
    <div className="w-[280px] shrink-0 flex flex-col gap-3.5 bg-bg-panel border-l border-[#FFFFFF0A] p-3.5 overflow-y-auto">
      {/* DEVICE */}
      <span className="text-[10px] font-bold tracking-[1.5px] text-[#FFFFFF40]">
        {t("panelDevice").toUpperCase()}
      </span>
      <div className="grid grid-cols-4 gap-2">
        {deviceButtons.map((d) => {
          const isActive = store.activeDeviceId === d.id;
          const Icon = d.icon;
          return (
            <button
              key={d.id}
              onClick={() => store.setActiveDevice(d.id)}
              className={`flex flex-col items-center justify-center gap-0.5 h-11 rounded-[7px] transition-colors ${
                isActive
                  ? "bg-[#7C3AED20] border border-[#7C3AED60]"
                  : "bg-[#FFFFFF06] hover:bg-[#FFFFFF0A]"
              }`}
            >
              <Icon
                className={`h-4 w-4 ${
                  isActive ? "text-[#A78BFA]" : "text-text-secondary"
                }`}
              />
              <span
                className={`text-[9px] ${
                  isActive ? "text-[#A78BFA]" : "text-text-secondary"
                }`}
              >
                {d.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Angle */}
      <span className="text-[11px] text-text-secondary">{t("angle")}</span>
      <div className="grid grid-cols-4 gap-1.5">
        {anglePresets.map((a) => {
          const isActive = a.value === selectedAngle;
          return (
            <button
              key={a.label}
              onClick={() => setSelectedAngle(a.value)}
              className={`flex items-center justify-center h-7 rounded-md text-[11px] transition-colors ${
                isActive
                  ? "bg-[#7C3AED20] border border-[#7C3AED60] text-[#A78BFA] font-medium"
                  : "bg-[#FFFFFF06] text-text-secondary hover:bg-[#FFFFFF0A]"
              }`}
            >
              {a.label}
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div className="h-px bg-[#FFFFFF0A]" />

      {/* TEXT */}
      <span className="text-[10px] font-bold tracking-[1.5px] text-[#FFFFFF40]">
        {t("panelText").toUpperCase()}
      </span>
      <input
        type="text"
        value={store.title}
        onChange={(e) => store.setTitle(e.target.value)}
        placeholder={t("title")}
        className="h-8 px-2.5 rounded-[7px] bg-[#FFFFFF08] text-xs text-white placeholder-[#FFFFFF50] outline-none focus:ring-1 focus:ring-[#7C3AED60]"
      />
      <input
        type="text"
        value={store.subtitle}
        onChange={(e) => store.setSubtitle(e.target.value)}
        placeholder={t("subtitle")}
        className="h-8 px-2.5 rounded-[7px] bg-[#FFFFFF08] text-xs text-[#FFFFFFAA] placeholder-[#FFFFFF50] outline-none focus:ring-1 focus:ring-[#7C3AED60]"
      />

      {/* Divider */}
      <div className="h-px bg-[#FFFFFF0A]" />

      {/* BACKGROUND */}
      <span className="text-[10px] font-bold tracking-[1.5px] text-[#FFFFFF40]">
        {t("panelBackground").toUpperCase()}
      </span>
      <div className="flex gap-1.5 flex-wrap">
        {gradientSwatches.map((s) => {
          const isActive = activeSwatchId === s.id;
          const isSolid = "solid" in s;
          const bg = isSolid
            ? (s as { solid: string }).solid
            : `linear-gradient(135deg, ${(s as { start: string }).start}, ${(s as { end: string }).end})`;
          return (
            <button
              key={s.id}
              onClick={() => {
                setActiveSwatchId(s.id);
                if (isSolid) {
                  store.setBackgroundType("solid");
                  store.setSolidColor((s as { solid: string }).solid);
                } else {
                  const gs = s as { start: string; end: string; gradientId: string | null };
                  if (gs.gradientId) {
                    store.setBackgroundType("gradient");
                    store.setGradientId(gs.gradientId);
                  } else {
                    store.setCustomGradient(gs.start, gs.end);
                  }
                }
              }}
              className={`w-7 h-7 rounded-md transition-all ${
                isActive
                  ? "ring-2 ring-white"
                  : "hover:ring-1 hover:ring-[#FFFFFF30]"
              }`}
              style={{
                background: bg,
                border: isSolid
                  ? "1px solid rgba(255,255,255,0.1)"
                  : undefined,
              }}
            />
          );
        })}
        {/* Auto extract (pipette) */}
        <button
          onClick={handleAutoExtract}
          className={`flex items-center justify-center w-7 h-7 rounded-md border transition-colors ${
            activeSwatchId === "auto"
              ? "bg-[#FFFFFF12] border-[#7C3AED60] ring-2 ring-white"
              : "bg-[#FFFFFF08] border-[#FFFFFF18] hover:bg-[#FFFFFF12]"
          }`}
        >
          <Pipette className="h-3 w-3 text-text-secondary" />
        </button>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#FFFFFF0A]" />

      {/* ZOOM DETAIL */}
      <span className="text-[10px] font-bold tracking-[1.5px] text-[#FFFFFF40]">
        {t("zoomDetail").toUpperCase()}
      </span>
      <button className="flex items-center justify-center gap-1.5 h-8 rounded-[7px] bg-[#0C4A6E30] border border-[#22D3EE40] text-[11px] font-medium text-[#22D3EE] hover:bg-[#0C4A6E50] transition-colors">
        <Search className="h-[13px] w-[13px]" />
        <span>{t("addZoomRegion")}</span>
      </button>
    </div>
  );
}
