"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { useExportStore } from "@/store/useExportStore";
import { useProjectStore } from "@/store/useProjectStore";
import { getPlatform } from "@/lib/export/platforms";
import { getTemplate } from "@/lib/canvas/templates";
import { getDevice } from "@/lib/devices/registry";
import { RenderConfig } from "@/lib/canvas/renderer";
import dynamic from "next/dynamic";

const MiniPreview = dynamic(
  () => import("@/components/workspace/MiniPreview"),
  { ssr: false }
);

function useExportPreviewConfig(
  platformWidth: number,
  platformHeight: number
): RenderConfig {
  const projectState = useProjectStore();

  return useMemo(() => {
    const template = getTemplate(projectState.activeTemplateId);
    const device = getDevice(projectState.activeDeviceId);

    return {
      width: platformWidth,
      height: platformHeight,
      backgroundType: projectState.backgroundType,
      gradientId: projectState.gradientId,
      solidColor: projectState.solidColor,
      customGradientStart: projectState.customGradientStart,
      customGradientEnd: projectState.customGradientEnd,
      customGradientAngle: projectState.customGradientAngle,
      deviceFrameSvgUrl: device.frameSvg,
      screenshotUrl: projectState.screenshot,
      deviceFrameWidth: device.frameWidth,
      deviceFrameHeight: device.frameHeight,
      screenRect: device.screenRect,
      deviceType: device.type,
      devicePosition: template.device,
      device2Position: template.device2,
      title: projectState.title,
      titleFontSize: projectState.titleFontSize,
      titleColor: projectState.titleColor,
      titleConfig: template.text.title,
      subtitle: projectState.subtitle,
      subtitleFontSize: projectState.subtitleFontSize,
      subtitleColor: projectState.subtitleColor,
      subtitleConfig: template.text.subtitle,
    };
  }, [projectState, platformWidth, platformHeight]);
}

function ExportPreviewCard({ platformId }: { platformId: string }) {
  const tp = useTranslations("platforms");
  const platform = getPlatform(platformId);
  if (!platform) return null;

  const config = useExportPreviewConfig(platform.width, platform.height);

  const aspect = platform.width / platform.height;
  const maxHeight = 280;
  const displayWidth = Math.min(aspect * maxHeight, 360);
  const displayHeight = displayWidth / aspect;

  return (
    <div className="flex flex-col items-center">
      <div className="rounded-lg overflow-hidden border border-gray-200 shadow-sm">
        <MiniPreview
          config={config}
          displayWidth={displayWidth}
          displayHeight={displayHeight}
        />
      </div>
      <p className="mt-2 text-sm font-medium text-gray-700">
        {tp(platformId as any)}
      </p>
      <p className="text-xs text-gray-400">
        {platform.width}×{platform.height}
      </p>
    </div>
  );
}

export default function ExportPreviewGrid() {
  const selectedIds = useExportStore((s) => s.selectedPlatformIds);

  if (selectedIds.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        <p>Select platforms to preview</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedIds.map((id) => (
          <ExportPreviewCard key={id} platformId={id} />
        ))}
      </div>
    </div>
  );
}
