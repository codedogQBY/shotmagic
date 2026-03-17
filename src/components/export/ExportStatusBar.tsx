"use client";

import { useTranslations } from "next-intl";
import { useExportStore } from "@/store/useExportStore";

interface ExportStatusBarProps {
  onExport: () => void;
}

export default function ExportStatusBar({ onExport }: ExportStatusBarProps) {
  const t = useTranslations("export");
  const selectedCount = useExportStore((s) => s.selectedPlatformIds.length);
  const isExporting = useExportStore((s) => s.isExporting);
  const progress = useExportStore((s) => s.progress);

  return (
    <div className="border-t border-gray-200 bg-white px-6 py-4 flex items-center justify-between">
      <div className="text-sm text-gray-500">
        {selectedCount} platform{selectedCount !== 1 ? "s" : ""} selected
      </div>
      <div className="flex items-center gap-4">
        {isExporting && (
          <div className="flex items-center gap-2">
            <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-violet-600 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs text-gray-500">{Math.round(progress)}%</span>
          </div>
        )}
        <button
          onClick={onExport}
          disabled={selectedCount === 0 || isExporting}
          className="px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-indigo-600 rounded-lg hover:from-violet-700 hover:to-indigo-700 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isExporting ? t("downloading") : t("exportZip")}
        </button>
      </div>
    </div>
  );
}
