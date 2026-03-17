export interface ProjectState {
  // Screenshot
  screenshot: string | null; // object URL
  screenshotWidth: number;
  screenshotHeight: number;
  screenshotType: "mobile" | "tablet" | "desktop" | "unknown";

  // Template
  activeTemplateId: string;

  // Device
  activeDeviceId: string;

  // Text
  title: string;
  titleFontSize: number;
  titleColor: string;
  subtitle: string;
  subtitleFontSize: number;
  subtitleColor: string;

  // Background
  backgroundType: "gradient" | "solid";
  gradientId: string;
  solidColor: string;
  customGradientStart: string;
  customGradientEnd: string;
  customGradientAngle: number;

  // Canvas
  zoom: number;
  canvasWidth: number;
  canvasHeight: number;
}

export interface ProjectActions {
  setScreenshot: (url: string, width: number, height: number) => void;
  clearScreenshot: () => void;
  setActiveTemplate: (id: string) => void;
  setActiveDevice: (id: string) => void;
  setTitle: (title: string) => void;
  setTitleFontSize: (size: number) => void;
  setTitleColor: (color: string) => void;
  setSubtitle: (subtitle: string) => void;
  setSubtitleFontSize: (size: number) => void;
  setSubtitleColor: (color: string) => void;
  setBackgroundType: (type: "gradient" | "solid") => void;
  setGradientId: (id: string) => void;
  setSolidColor: (color: string) => void;
  setZoom: (zoom: number) => void;
  setCanvasSize: (width: number, height: number) => void;
  setCustomGradient: (start: string, end: string) => void;
}
