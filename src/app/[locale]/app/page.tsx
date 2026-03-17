"use client";

import { useRef, useEffect } from "react";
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
import { getPlatform } from "@/lib/export/platforms";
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

export default function WorkspacePage() {
  const t = useTranslations("workspace");
  const screenshot = useProjectStore((s) => s.screenshot);
  const zoom = useProjectStore((s) => s.zoom);
  const setActiveTemplate = useProjectStore((s) => s.setActiveTemplate);
  const stageRef = useRef<Konva.Stage>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const templateId = searchParams.get("template");
    if (templateId) {
      setActiveTemplate(templateId);
    }
  }, [searchParams, setActiveTemplate]);

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] bg-bg-primary">
      {/* Top Bar */}
      <div className="flex items-center justify-between h-12 px-5 bg-bg-panel border-b border-[#FFFFFF0A] shrink-0">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-[18px] w-[18px] text-[#A78BFA]" />
          <span className="text-[15px] font-bold text-white">ShotMagic</span>
          <div className="w-px h-4 bg-[#FFFFFF15]" />
          <span className="text-[13px] text-text-secondary">
            my-app-promo.shot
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
          <button className="flex items-center gap-1.5 rounded-[7px] bg-accent px-4 py-[7px] text-xs font-semibold text-white hover:bg-accent-hover transition-colors">
            <Download className="h-[13px] w-[13px]" />
            <span>Export All</span>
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
          <div className="flex items-center justify-center w-4 h-4 rounded bg-accent">
            <Check className="h-2.5 w-2.5 text-white" />
          </div>
          <span className="text-xs font-medium text-white">
            5 of 6 slides selected
          </span>
          <div className="w-px h-4 bg-[#FFFFFF15]" />
          <button className="text-xs font-medium text-[#A78BFA] hover:text-[#C4B5FD] transition-colors">
            Select All
          </button>
        </div>
        <div className="flex items-center gap-2.5">
          <button className="flex items-center gap-1.5 rounded-md bg-[#FFFFFF08] px-3 py-1.5 text-[11px] font-medium text-white hover:bg-[#FFFFFF12] transition-colors">
            <span>PNG</span>
            <ChevronDown className="h-3 w-3 text-text-secondary" />
          </button>
          <button className="flex items-center gap-1.5 rounded-md bg-[#FFFFFF08] px-3 py-1.5 text-[11px] font-medium text-white hover:bg-[#FFFFFF12] transition-colors">
            <span>2x</span>
            <ChevronDown className="h-3 w-3 text-text-secondary" />
          </button>
          <button className="flex items-center gap-1.5 rounded-[7px] bg-accent px-[18px] py-[7px] text-xs font-semibold text-white hover:bg-accent-hover transition-colors">
            <Download className="h-[13px] w-[13px]" />
            <span>Export All</span>
          </button>
        </div>
      </div>
    </div>
  );
}
