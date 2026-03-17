"use client";

import { useCallback, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useProjectStore } from "@/store/useProjectStore";
import { useExportStore } from "@/store/useExportStore";
import { getPlatform, platforms } from "@/lib/export/platforms";
import { getTemplate } from "@/lib/canvas/templates";
import { getDevice } from "@/lib/devices/registry";
import { renderToCanvas, RenderConfig } from "@/lib/canvas/renderer";
import { createAndDownloadZip } from "@/lib/export/zip";
import MiniPreview from "@/components/workspace/MiniPreview";
import {
  Sparkles,
  Github,
  Check,
  Download,
  RefreshCw,
} from "lucide-react";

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

const platformList = [
  { id: "appStoreIPhone67", emoji: "📱", label: "App Store (1290×2796)" },
  { id: "googlePlayPhone", emoji: "▶", label: "Google Play (1080×1920)" },
  { id: "productHunt", emoji: "🚀", label: "Product Hunt (1270×760)" },
  { id: "twitterX", emoji: "𝕏", label: "Twitter/X (1200×675)" },
  { id: "instagramFeed", emoji: "📷", label: "Instagram (1080×1350)" },
  { id: "xiaohongshu", emoji: "📕", label: "小红书 (1242×1660)" },
];

export default function ExportPage() {
  const t = useTranslations("export");
  const tNav = useTranslations("nav");
  const screenshot = useProjectStore((s) => s.screenshot);
  const projectState = useProjectStore();
  const exportStore = useExportStore();

  // Build render configs for each selected platform for MiniPreview
  const previewConfigs = useMemo(() => {
    const configs: Record<string, RenderConfig> = {};
    for (const id of exportStore.selectedPlatformIds) {
      const platform = getPlatform(id);
      if (platform) {
        configs[id] = buildRenderConfig(projectState, platform.width, platform.height);
      }
    }
    return configs;
  }, [
    exportStore.selectedPlatformIds,
    projectState.activeTemplateId,
    projectState.activeDeviceId,
    projectState.screenshot,
    projectState.backgroundType,
    projectState.gradientId,
    projectState.solidColor,
    projectState.customGradientStart,
    projectState.customGradientEnd,
    projectState.title,
    projectState.subtitle,
  ]);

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

      const config = buildRenderConfig(
        projectState,
        platform.width,
        platform.height
      );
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
        <p className="text-lg text-text-secondary mb-6">{t("noDesign")}</p>
        <Link
          href="/app"
          className="px-6 py-3 text-sm font-medium text-white bg-accent rounded-lg hover:bg-accent-hover transition-colors"
        >
          {t("goToWorkspace")}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-bg-primary">
      {/* Export Nav */}
      <div className="flex items-center justify-between h-12 px-12 bg-bg-panel border-b border-[#FFFFFF0A] shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className="h-[18px] w-[18px] text-[#A78BFA]" />
          <span className="text-[15px] font-bold text-white">ShotMagic</span>
          <div className="flex items-center gap-4 pl-6">
            <Link
              href="/app"
              className="text-[13px] text-[#FFFFFF66] hover:text-white transition-colors"
            >
              {tNav("workspace")}
            </Link>
            <Link
              href="/templates"
              className="text-[13px] text-[#FFFFFF66] hover:text-white transition-colors"
            >
              {tNav("templates")}
            </Link>
            <span className="text-[13px] font-semibold text-[#FFFFFFEE]">
              {tNav("export")}
            </span>
          </div>
        </div>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[13px] text-[#FFFFFF88] hover:text-white transition-colors"
        >
          <Github className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar 280px */}
        <div className="w-[280px] shrink-0 flex flex-col gap-5 bg-bg-panel border-r border-[#FFFFFF0A] p-5 overflow-y-auto">
          <h3 className="text-base font-bold text-[#FFFFFFEE]">
            {t("exportSettings")}
          </h3>

          {/* Platforms */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-[#FFFFFF99]">
              {t("selectPlatforms")}
            </span>
            <div className="flex flex-col gap-1.5">
              {platformList.map((p) => {
                const isSelected =
                  exportStore.selectedPlatformIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    onClick={() => exportStore.togglePlatform(p.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[11px] transition-colors ${
                      isSelected
                        ? "bg-[#7C3AED33] border border-[#7C3AED]"
                        : "bg-[#FFFFFF08] border border-[#FFFFFF15] hover:bg-[#FFFFFF0C]"
                    }`}
                  >
                    <span>{p.emoji}</span>
                    <span
                      className={
                        isSelected ? "text-[#FFFFFFDD]" : "text-[#FFFFFF88]"
                      }
                    >
                      {p.label}
                    </span>
                    {isSelected && (
                      <Check className="ml-auto h-3 w-3 text-accent" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-px bg-[#FFFFFF10]" />

          {/* Format & Quality */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-[#FFFFFF99]">
              {t("formatAndQuality")}
            </span>
            <div className="flex gap-1.5">
              {(["png", "jpg", "webp"] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => exportStore.setFormat(fmt)}
                  className={`flex-1 flex items-center justify-center py-1.5 rounded-md text-[11px] uppercase transition-colors ${
                    exportStore.format === fmt
                      ? "bg-accent text-white font-semibold"
                      : "bg-[#FFFFFF10] text-[#FFFFFF88] hover:bg-[#FFFFFF18]"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>

            {/* Quality */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-[#FFFFFF88]">{t("quality")}</span>
                <span className="text-[11px] font-semibold text-[#FFFFFFDD]">
                  {Math.round(exportStore.quality * 100)}%
                </span>
              </div>
              <div className="h-1 bg-[#FFFFFF15] rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full"
                  style={{
                    width: `${exportStore.quality * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Scale */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-[#FFFFFF88]">{t("scale")}</span>
                <span className="text-[11px] font-semibold text-[#FFFFFFDD]">
                  {exportStore.scale}x
                </span>
              </div>
              <div className="flex gap-1.5">
                {[1, 2, 3].map((s) => (
                  <button
                    key={s}
                    onClick={() => exportStore.setScale(s)}
                    className={`flex-1 py-1 rounded text-[10px] transition-colors ${
                      exportStore.scale === s
                        ? "bg-accent text-white font-semibold"
                        : "bg-[#FFFFFF10] text-[#FFFFFF88] hover:bg-[#FFFFFF18]"
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="h-px bg-[#FFFFFF10]" />

          {/* Summary */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#FFFFFF99]">
              {t("exportSummary")}
            </span>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#FFFFFF66]">
                {t("selectedPlatforms")}
              </span>
              <span className="text-[11px] font-semibold text-[#FFFFFFDD]">
                {exportStore.selectedPlatformIds.length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#FFFFFF66]">
                {t("format")}
              </span>
              <span className="text-[11px] font-semibold text-[#FFFFFFDD]">
                {exportStore.format.toUpperCase()} @ {exportStore.scale}x
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#FFFFFF66]">
                {t("totalImages")}
              </span>
              <span className="text-[11px] font-bold text-[#A78BFA]">
                {exportStore.selectedPlatformIds.length}
              </span>
            </div>
          </div>

          {/* Export Button */}
          <button
            onClick={handleExport}
            disabled={
              exportStore.selectedPlatformIds.length === 0 ||
              exportStore.isExporting
            }
            className="flex items-center justify-center gap-2 w-full py-3 rounded-[10px] bg-gradient-to-b from-accent to-[#6D28D9] text-sm font-bold text-white hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {exportStore.isExporting ? (
              <>
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                <span>{t("downloading")}</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>{t("exportZip")}</span>
              </>
            )}
          </button>
        </div>

        {/* Main area */}
        <div className="flex-1 flex flex-col gap-5 bg-bg-canvas p-6 overflow-y-auto">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#FFFFFFEE]">
              {t("previewAndExport")}
            </h2>
          </div>

          {exportStore.selectedPlatformIds.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-text-secondary">
              <p>{t("selectPlatformsToPreview")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {exportStore.selectedPlatformIds.map((id) => {
                const platform = getPlatform(id);
                if (!platform) return null;
                const aspect = platform.width / platform.height;
                const maxH = 200;
                const displayW = Math.min(aspect * maxH, 300);
                const displayH = displayW / aspect;
                const config = previewConfigs[id];

                return (
                  <div
                    key={id}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl border border-[#FFFFFF0A] bg-[#FFFFFF06]"
                  >
                    {config ? (
                      <MiniPreview
                        config={config}
                        displayWidth={Math.round(displayW)}
                        displayHeight={Math.round(displayH)}
                      />
                    ) : (
                      <div
                        className="rounded-lg bg-gradient-to-br from-accent to-[#06B6D4] flex items-center justify-center"
                        style={{ width: displayW, height: displayH }}
                      >
                        <span className="text-xs text-white/60">
                          {platform.width}×{platform.height}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-white">
                        {platform.name}
                      </span>
                      <span className="text-[10px] text-text-secondary">
                        {platform.width}×{platform.height}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Progress */}
          {exportStore.isExporting && (
            <div className="flex items-center gap-3 p-4 rounded-lg bg-[#FFFFFF06] border border-[#FFFFFF0A]">
              <div className="flex-1 h-1 bg-[#FFFFFF15] rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all"
                  style={{ width: `${exportStore.progress}%` }}
                />
              </div>
              <span className="text-xs text-text-secondary">
                {Math.round(exportStore.progress)}%
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
