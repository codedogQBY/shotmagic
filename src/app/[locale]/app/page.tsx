"use client";

import { useRef, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { useProjectStore } from "@/store/useProjectStore";
import { useExportStore } from "@/store/useExportStore";
import UploadZone from "@/components/workspace/UploadZone";
import LeftPanel from "@/components/workspace/LeftPanel";
import RightPanel from "@/components/workspace/RightPanel";
import { renderToCanvas, RenderConfig } from "@/lib/canvas/renderer";
import { getTemplate } from "@/lib/canvas/templates";
import { getDevice } from "@/lib/devices/registry";
import { getPlatform, platforms } from "@/lib/export/platforms";
import { createAndDownloadZip } from "@/lib/export/zip";
import {
  Sparkles,
  Undo2,
  Redo2,
  Download,
  Check,
  ChevronDown,
} from "lucide-react";
import type Konva from "konva";

const CanvasStage = dynamic(
  () => import("@/components/workspace/CanvasStage"),
  { ssr: false }
);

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

export default function WorkspacePage() {
  const t = useTranslations("workspace");
  const screenshot = useProjectStore((s) => s.screenshot);
  const zoom = useProjectStore((s) => s.zoom);
  const setActiveTemplate = useProjectStore((s) => s.setActiveTemplate);
  const projectState = useProjectStore();
  const exportStore = useExportStore();
  const stageRef = useRef<Konva.Stage>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const templateId = searchParams.get("template");
    if (templateId) {
      setActiveTemplate(templateId);
    }
  }, [searchParams, setActiveTemplate]);

  // Initialize default platform selections if empty
  useEffect(() => {
    if (exportStore.selectedPlatformIds.length === 0) {
      exportStore.selectAllPlatforms(platforms.map((p) => p.id));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleExportAll = useCallback(async () => {
    const ids = exportStore.selectedPlatformIds;
    if (ids.length === 0) return;

    exportStore.setExporting(true);
    exportStore.setProgress(0);

    const files: { name: string; blob: Blob }[] = [];
    const total = ids.length;

    for (let i = 0; i < total; i++) {
      const platform = getPlatform(ids[i]);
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
        canvas.toBlob((b) => resolve(b!), mimeType, exportStore.quality);
      });

      const ext = exportStore.format === "jpg" ? "jpg" : exportStore.format;
      files.push({
        name: `${ids[i]}-${platform.width}x${platform.height}.${ext}`,
        blob,
      });
      exportStore.setProgress(((i + 1) / total) * 100);
    }

    await createAndDownloadZip(files);
    exportStore.setExporting(false);
    exportStore.setProgress(0);
  }, [exportStore, projectState]);

  const selectedCount = exportStore.selectedPlatformIds.length;
  const totalCount = platforms.length;
  const formatLabel = exportStore.format.toUpperCase();
  const scaleLabel = `${exportStore.scale}x`;

  return (
    <div className="flex flex-col h-screen bg-bg-primary">
      {/* Top Bar */}
      <div className="flex items-center justify-between h-12 px-5 bg-bg-panel border-b border-[#FFFFFF0A] shrink-0">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-[18px] w-[18px] text-[#A78BFA]" />
          <span className="text-[15px] font-bold text-white">ShotMagic</span>
          <div className="w-px h-4 bg-[#FFFFFF15]" />
          <span className="text-[13px] text-text-secondary">
            {t("fileName")}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <button className="flex items-center justify-center w-7 h-7 rounded-md bg-[#FFFFFF08] hover:bg-[#FFFFFF12] transition-colors">
            <Undo2 className="h-3.5 w-3.5 text-text-secondary" />
          </button>
          <button className="flex items-center justify-center w-7 h-7 rounded-md bg-[#FFFFFF08] hover:bg-[#FFFFFF12] transition-colors">
            <Redo2 className="h-3.5 w-3.5 text-text-secondary" />
          </button>
          <span className="text-xs text-text-secondary">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={handleExportAll}
            disabled={exportStore.isExporting}
            className="flex items-center gap-1.5 rounded-[7px] bg-accent px-4 py-[7px] text-xs font-semibold text-white hover:bg-accent-hover transition-colors disabled:opacity-50"
          >
            <Download className="h-[13px] w-[13px]" />
            <span>{exportStore.isExporting ? t("exporting") : t("exportAll")}</span>
          </button>
        </div>
      </div>

      {/* Main Body */}
      <div className="flex flex-1 overflow-hidden">
        <LeftPanel />
        <div className="flex-1 flex items-center justify-center bg-bg-canvas p-8">
          {screenshot ? (
            <CanvasStage stageRef={stageRef} />
          ) : (
            <div className="max-w-md w-full">
              <UploadZone />
            </div>
          )}
        </div>
        <RightPanel />
      </div>

      {/* Batch Export Bar */}
      <div className="flex items-center justify-between h-12 px-5 bg-bg-panel border-t border-[#FFFFFF0A] shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (selectedCount === totalCount) {
                exportStore.deselectAllPlatforms();
              } else {
                exportStore.selectAllPlatforms(platforms.map((p) => p.id));
              }
            }}
            className={`flex items-center justify-center w-4 h-4 rounded transition-colors ${
              selectedCount > 0
                ? "bg-accent"
                : "bg-[#FFFFFF08] border border-[#FFFFFF30]"
            }`}
          >
            {selectedCount > 0 && (
              <Check className="h-2.5 w-2.5 text-white" />
            )}
          </button>
          <span className="text-xs font-medium text-white">
            {selectedCount} / {totalCount}
          </span>
          <div className="w-px h-4 bg-[#FFFFFF15]" />
          <button
            onClick={() =>
              exportStore.selectAllPlatforms(platforms.map((p) => p.id))
            }
            className="text-xs font-medium text-[#A78BFA] hover:text-[#C4B5FD] transition-colors"
          >
            {t("selectAll")}
          </button>
        </div>
        <div className="flex items-center gap-2.5">
          {/* Format toggle */}
          <button
            onClick={() => {
              const fmts: Array<"png" | "jpg" | "webp"> = ["png", "jpg", "webp"];
              const idx = fmts.indexOf(exportStore.format);
              exportStore.setFormat(fmts[(idx + 1) % fmts.length]);
            }}
            className="flex items-center gap-1.5 rounded-md bg-[#FFFFFF08] px-3 py-1.5 text-[11px] font-medium text-white hover:bg-[#FFFFFF12] transition-colors"
          >
            <span>{formatLabel}</span>
            <ChevronDown className="h-3 w-3 text-text-secondary" />
          </button>
          {/* Scale toggle */}
          <button
            onClick={() => {
              const scales = [1, 2, 3];
              const idx = scales.indexOf(exportStore.scale);
              exportStore.setScale(scales[(idx + 1) % scales.length]);
            }}
            className="flex items-center gap-1.5 rounded-md bg-[#FFFFFF08] px-3 py-1.5 text-[11px] font-medium text-white hover:bg-[#FFFFFF12] transition-colors"
          >
            <span>{scaleLabel}</span>
            <ChevronDown className="h-3 w-3 text-text-secondary" />
          </button>
          <button
            onClick={handleExportAll}
            disabled={selectedCount === 0 || exportStore.isExporting}
            className="flex items-center gap-1.5 rounded-[7px] bg-accent px-[18px] py-[7px] text-xs font-semibold text-white hover:bg-accent-hover transition-colors disabled:opacity-50"
          >
            <Download className="h-[13px] w-[13px]" />
            <span>{exportStore.isExporting ? t("exporting") : t("exportAll")}</span>
          </button>
        </div>
      </div>

      {/* Export Progress */}
      {exportStore.isExporting && (
        <div className="absolute bottom-14 left-0 right-0 h-1 bg-[#FFFFFF10]">
          <div
            className="h-full bg-accent transition-all"
            style={{ width: `${exportStore.progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
