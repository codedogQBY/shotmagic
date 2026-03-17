import { create } from "zustand";
import { ProjectState, ProjectActions } from "@/types/project";
import { getTemplate } from "@/lib/canvas/templates";

function detectScreenshotType(
  width: number,
  height: number
): ProjectState["screenshotType"] {
  const ratio = width / height;
  if (ratio < 0.7) return "mobile";
  if (ratio < 1.0) return "tablet";
  if (ratio >= 1.0) return "desktop";
  return "unknown";
}

export const useProjectStore = create<ProjectState & ProjectActions>(
  (set) => ({
    // Initial state
    screenshot: null,
    screenshotWidth: 0,
    screenshotHeight: 0,
    screenshotType: "unknown",
    activeTemplateId: "front-facing",
    activeDeviceId: "iphone16",
    title: "",
    titleFontSize: 48,
    titleColor: "#ffffff",
    subtitle: "",
    subtitleFontSize: 24,
    subtitleColor: "rgba(255,255,255,0.8)",
    backgroundType: "gradient",
    gradientId: "purple-blue",
    solidColor: "#667eea",
    customGradientStart: "#667eea",
    customGradientEnd: "#764ba2",
    customGradientAngle: 135,
    zoom: 1,
    canvasWidth: 1290,
    canvasHeight: 2796,

    // Actions
    setScreenshot: (url, width, height) =>
      set((state) => {
        const type = detectScreenshotType(width, height);
        // Auto-select device based on screenshot type
        let deviceId = state.activeDeviceId;
        if (type === "mobile") deviceId = "iphone16";
        else if (type === "tablet") deviceId = "ipad";
        else if (type === "desktop") deviceId = "macbook";
        return {
          screenshot: url,
          screenshotWidth: width,
          screenshotHeight: height,
          screenshotType: type,
          activeDeviceId: deviceId,
        };
      }),
    clearScreenshot: () =>
      set({ screenshot: null, screenshotWidth: 0, screenshotHeight: 0, screenshotType: "unknown" }),
    setActiveTemplate: (id) =>
      set(() => {
        const tmpl = getTemplate(id);
        return {
          activeTemplateId: id,
          gradientId: tmpl.background.defaultGradient,
        };
      }),
    setActiveDevice: (id) => set({ activeDeviceId: id }),
    setTitle: (title) => set({ title }),
    setTitleFontSize: (titleFontSize) => set({ titleFontSize }),
    setTitleColor: (titleColor) => set({ titleColor }),
    setSubtitle: (subtitle) => set({ subtitle }),
    setSubtitleFontSize: (subtitleFontSize) => set({ subtitleFontSize }),
    setSubtitleColor: (subtitleColor) => set({ subtitleColor }),
    setBackgroundType: (backgroundType) => set({ backgroundType }),
    setGradientId: (gradientId) => set({ gradientId }),
    setSolidColor: (solidColor) => set({ solidColor }),
    setZoom: (zoom) => set({ zoom }),
    setCanvasSize: (canvasWidth, canvasHeight) =>
      set({ canvasWidth, canvasHeight }),
    setCustomGradient: (start, end) =>
      set({
        backgroundType: "gradient",
        gradientId: "__custom__",
        customGradientStart: start,
        customGradientEnd: end,
      }),
  })
);
