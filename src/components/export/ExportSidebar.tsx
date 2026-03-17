"use client";

import { useTranslations } from "next-intl";
import { useExportStore } from "@/store/useExportStore";
import { platforms } from "@/lib/export/platforms";

export default function ExportSidebar() {
  const t = useTranslations("export");
  const tp = useTranslations("platforms");
  const store = useExportStore();

  return (
    <div className="w-72 border-r border-gray-200 bg-white overflow-y-auto flex-shrink-0 p-4">
      {/* Platform selection */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        {t("selectPlatforms")}
      </h3>
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => store.selectAllPlatforms(platforms.map((p) => p.id))}
          className="text-xs px-2 py-1 rounded border border-gray-200 hover:bg-gray-50 text-gray-500"
        >
          {t("selectAll")}
        </button>
        <button
          onClick={() => store.deselectAllPlatforms()}
          className="text-xs px-2 py-1 rounded border border-gray-200 hover:bg-gray-50 text-gray-500"
        >
          {t("deselectAll")}
        </button>
      </div>
      <div className="space-y-1 mb-6">
        {platforms.map((p) => (
          <label
            key={p.id}
            className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-50 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={store.selectedPlatformIds.includes(p.id)}
              onChange={() => store.togglePlatform(p.id)}
              className="rounded border-gray-300 text-violet-600 focus:ring-violet-500"
            />
            <span className="text-sm text-gray-700">{tp(p.id as any)}</span>
            <span className="text-xs text-gray-400 ml-auto">
              {p.width}×{p.height}
            </span>
          </label>
        ))}
      </div>

      {/* Format */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">{t("format")}</h3>
      <div className="flex gap-2 mb-6">
        {(["png", "jpg", "webp"] as const).map((fmt) => (
          <button
            key={fmt}
            onClick={() => store.setFormat(fmt)}
            className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors uppercase ${
              store.format === fmt
                ? "border-violet-400 bg-violet-50 text-violet-700"
                : "border-gray-200 text-gray-500"
            }`}
          >
            {fmt}
          </button>
        ))}
      </div>

      {/* Quality */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">{t("quality")}</h3>
      <input
        type="range"
        min="0.1"
        max="1"
        step="0.05"
        value={store.quality}
        onChange={(e) => store.setQuality(parseFloat(e.target.value))}
        className="w-full mb-1"
      />
      <p className="text-xs text-gray-400 mb-6 text-center">
        {Math.round(store.quality * 100)}%
      </p>

      {/* Scale */}
      <h3 className="text-sm font-semibold text-gray-700 mb-3">{t("scale")}</h3>
      <div className="flex gap-2">
        {[1, 2, 3].map((s) => (
          <button
            key={s}
            onClick={() => store.setScale(s)}
            className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors ${
              store.scale === s
                ? "border-violet-400 bg-violet-50 text-violet-700"
                : "border-gray-200 text-gray-500"
            }`}
          >
            {s}x
          </button>
        ))}
      </div>
    </div>
  );
}
