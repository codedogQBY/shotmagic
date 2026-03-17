"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";
import { useProjectStore } from "@/store/useProjectStore";
import { devices } from "@/lib/devices/registry";
import { gradients, gradientToCSS } from "@/lib/backgrounds/gradients";
import { extractDominantColors } from "@/lib/backgrounds/colorExtractor";

export default function RightPanel() {
  const t = useTranslations("workspace");
  const store = useProjectStore();

  const handleAutoExtract = useCallback(async () => {
    if (!store.screenshot) return;
    const [start, end] = await extractDominantColors(store.screenshot);
    store.setCustomGradient(start, end);
  }, [store]);

  return (
    <div className="w-72 border-l border-gray-200 bg-white overflow-y-auto flex-shrink-0">
      {/* Device selector */}
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          {t("deviceModel")}
        </h3>
        <div className="space-y-1">
          {devices.map((d) => (
            <button
              key={d.id}
              onClick={() => store.setActiveDevice(d.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                store.activeDeviceId === d.id
                  ? "bg-violet-50 text-violet-700 font-medium"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {d.name}
              <span className="text-xs text-gray-400 ml-2">{d.type}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Text editing */}
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          {t("panelText")}
        </h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">{t("title")}</label>
            <input
              type="text"
              value={store.title}
              onChange={(e) => store.setTitle(e.target.value)}
              placeholder={t("titlePlaceholder")}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-violet-400"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">{t("subtitle")}</label>
            <input
              type="text"
              value={store.subtitle}
              onChange={(e) => store.setSubtitle(e.target.value)}
              placeholder={t("subtitlePlaceholder")}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-violet-400"
            />
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="text-xs text-gray-500 mb-1 block">{t("fontSize")}</label>
              <input
                type="number"
                value={store.titleFontSize}
                onChange={(e) => store.setTitleFontSize(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-violet-400"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500 mb-1 block">{t("fontColor")}</label>
              <input
                type="color"
                value={store.titleColor}
                onChange={(e) => store.setTitleColor(e.target.value)}
                className="w-full h-9 border border-gray-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Background */}
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          {t("panelBackground")}
        </h3>
        <div className="flex gap-2 mb-3">
          <button
            onClick={() => store.setBackgroundType("gradient")}
            className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors ${
              store.backgroundType === "gradient"
                ? "border-violet-400 bg-violet-50 text-violet-700"
                : "border-gray-200 text-gray-500"
            }`}
          >
            {t("bgGradient")}
          </button>
          <button
            onClick={() => store.setBackgroundType("solid")}
            className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors ${
              store.backgroundType === "solid"
                ? "border-violet-400 bg-violet-50 text-violet-700"
                : "border-gray-200 text-gray-500"
            }`}
          >
            {t("bgSolid")}
          </button>
        </div>

        {/* Auto-extract colors from screenshot */}
        {store.screenshot && (
          <button
            onClick={handleAutoExtract}
            className="w-full text-xs py-2 mb-3 rounded-lg border border-dashed border-violet-300 text-violet-600 hover:bg-violet-50 transition-colors"
          >
            🎨 {t("autoColor")}
          </button>
        )}

        {store.backgroundType === "gradient" ? (
          <div className="grid grid-cols-5 gap-1.5">
            {gradients.map((g) => (
              <button
                key={g.id}
                onClick={() => store.setGradientId(g.id)}
                className={`h-8 rounded-md border-2 transition-all ${
                  store.gradientId === g.id
                    ? "border-violet-500 scale-110 shadow-sm"
                    : "border-transparent hover:border-gray-300"
                }`}
                style={{ background: gradientToCSS(g) }}
                title={g.name}
              />
            ))}
          </div>
        ) : (
          <input
            type="color"
            value={store.solidColor}
            onChange={(e) => store.setSolidColor(e.target.value)}
            className="w-full h-10 border border-gray-200 rounded-lg cursor-pointer"
          />
        )}
      </div>

      {/* Zoom controls */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          {t("panelZoom")}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => store.setZoom(Math.max(0.25, store.zoom - 0.1))}
            className="flex-1 text-sm py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            −
          </button>
          <span className="flex-1 text-sm text-center py-1.5 text-gray-600">
            {Math.round(store.zoom * 100)}%
          </span>
          <button
            onClick={() => store.setZoom(Math.min(3, store.zoom + 0.1))}
            className="flex-1 text-sm py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            +
          </button>
        </div>
        <button
          onClick={() => store.setZoom(1)}
          className="w-full text-xs py-1.5 mt-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-500"
        >
          {t("zoomFit")}
        </button>
      </div>
    </div>
  );
}
