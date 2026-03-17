"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useProjectStore } from "@/store/useProjectStore";
import { useExportStore } from "@/store/useExportStore";
import { getPlatform } from "@/lib/export/platforms";
import { getTemplate } from "@/lib/canvas/templates";
import { getDevice } from "@/lib/devices/registry";
import { renderToCanvas, RenderConfig } from "@/lib/canvas/renderer";
import { createAndDownloadZip } from "@/lib/export/zip";
import ExportSidebar from "@/components/export/ExportSidebar";
import ExportPreviewGrid from "@/components/export/ExportPreviewGrid";
import ExportStatusBar from "@/components/export/ExportStatusBar";

function buildRenderConfig(
  projectState: ReturnType<typeof useProjectStore.getState>,
  width: number,
  height: number
): RenderConfig {
  const template = getTemplate(projectState.activeTemplateId);
  const device = getDevice(projectState.activeDeviceId);

  return {
    width,
    height,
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
}

export default function ExportPage() {
  const t = useTranslations("export");
  const screenshot = useProjectStore((s) => s.screenshot);
  const projectState = useProjectStore();
  const exportStore = useExportStore();

  const handleExport = useCallback(async () => {
    if (exportStore.selectedPlatformIds.length === 0) return;

    exportStore.setExporting(true);
    exportStore.setProgress(0);

    const files: { name: string; blob: Blob }[] = [];
    const total = exportStore.selectedPlatformIds.length;

    for (let i = 0; i < total; i++) {
      const platformId = exportStore.selectedPlatformIds[i];
      const platform = getPlatform(platformId);
      if (!platform) continue;

      const config = buildRenderConfig(projectState, platform.width, platform.height);
      const canvas = await renderToCanvas(config, exportStore.scale);

      const mimeType =
        exportStore.format === "jpg"
          ? "image/jpeg"
          : exportStore.format === "webp"
            ? "image/webp"
            : "image/png";

      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob(
          (b) => resolve(b!),
          mimeType,
          exportStore.quality
        );
      });

      const ext = exportStore.format === "jpg" ? "jpg" : exportStore.format;
      files.push({
        name: `${platformId}-${platform.width}x${platform.height}.${ext}`,
        blob,
      });

      exportStore.setProgress(((i + 1) / total) * 100);
    }

    await createAndDownloadZip(files);
    exportStore.setExporting(false);
    exportStore.setProgress(0);
  }, [exportStore, projectState]);

  if (!screenshot) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="text-6xl mb-4">📦</div>
        <p className="text-lg text-gray-500 mb-6">{t("noDesign")}</p>
        <Link
          href="/app"
          className="px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-indigo-600 rounded-lg hover:from-violet-700 hover:to-indigo-700 transition-all"
        >
          {t("goToWorkspace")}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <div className="px-6 py-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">{t("pageTitle")}</h1>
        <p className="text-gray-500 mt-1">{t("pageSubtitle")}</p>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <ExportSidebar />
        <ExportPreviewGrid />
      </div>
      <ExportStatusBar onExport={handleExport} />
    </div>
  );
}
