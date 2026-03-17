"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { templates, getTemplate } from "@/lib/canvas/templates";
import { getGradient, gradientToCSS } from "@/lib/backgrounds/gradients";
import { getDevice } from "@/lib/devices/registry";
import { useProjectStore } from "@/store/useProjectStore";
import { TemplateConfig } from "@/types/template";
import { RenderConfig } from "@/lib/canvas/renderer";
import dynamic from "next/dynamic";

const MiniPreview = dynamic(
  () => import("@/components/workspace/MiniPreview"),
  { ssr: false }
);

function useTemplatePreviewConfig(template: TemplateConfig): RenderConfig {
  const screenshot = useProjectStore((s) => s.screenshot);
  const activeDeviceId = useProjectStore((s) => s.activeDeviceId);

  return useMemo(() => {
    const device = getDevice(activeDeviceId);
    return {
      width: 1080,
      height: 1920,
      backgroundType: "gradient" as const,
      gradientId: template.background.defaultGradient,
      solidColor: "#667eea",
      customGradientStart: "#667eea",
      customGradientEnd: "#764ba2",
      customGradientAngle: 135,
      deviceFrameSvgUrl: device.frameSvg,
      screenshotUrl: screenshot,
      deviceFrameWidth: device.frameWidth,
      deviceFrameHeight: device.frameHeight,
      screenRect: device.screenRect,
      deviceType: device.type,
      devicePosition: template.device,
      device2Position: template.device2,
      title: template.name,
      titleFontSize: template.text.title.fontSize,
      titleColor: "#ffffff",
      titleConfig: template.text.title,
      subtitle: template.description,
      subtitleFontSize: template.text.subtitle.fontSize,
      subtitleColor: "rgba(255,255,255,0.8)",
      subtitleConfig: template.text.subtitle,
    };
  }, [template, screenshot, activeDeviceId]);
}

function TemplateCard({
  template,
  onUse,
}: {
  template: TemplateConfig;
  onUse: (id: string) => void;
}) {
  const t = useTranslations("templates");
  const config = useTemplatePreviewConfig(template);

  return (
    <div className="group rounded-2xl border border-gray-100 overflow-hidden hover:border-violet-200 hover:shadow-lg transition-all">
      <div className="h-48 sm:h-56 relative bg-gray-100 flex items-center justify-center">
        <MiniPreview
          config={config}
          displayWidth={320}
          displayHeight={224}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
          <button
            onClick={() => onUse(template.id)}
            className="opacity-0 group-hover:opacity-100 px-5 py-2 bg-white text-violet-600 text-sm font-medium rounded-lg shadow-lg transition-all transform translate-y-2 group-hover:translate-y-0"
          >
            {t("useTemplate")}
          </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">{template.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{template.description}</p>
        <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 capitalize">
          {template.category}
        </span>
      </div>
    </div>
  );
}

export default function TemplateGrid({
  filter,
  onUse,
}: {
  filter: string;
  onUse: (id: string) => void;
}) {
  const filtered =
    filter === "all"
      ? templates
      : templates.filter((t) => t.category === filter);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map((tmpl) => (
        <TemplateCard key={tmpl.id} template={tmpl} onUse={onUse} />
      ))}
    </div>
  );
}
