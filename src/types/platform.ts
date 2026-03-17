export interface PlatformPreset {
  id: string;
  name: string;
  nameKey: string;
  width: number;
  height: number;
  format: "png" | "jpg" | "webp";
  category: "appStore" | "googlePlay" | "social" | "web";
}

export interface ExportConfig {
  platformId: string;
  format: "png" | "jpg" | "webp";
  quality: number; // 0-1
  scale: number; // 1x, 2x, 3x
}
