import { TemplateConfig } from "@/types/template";

export const templates: TemplateConfig[] = [
  {
    id: "front-facing",
    name: "Front Facing",
    nameKey: "Front Facing",
    category: "device",
    description: "Classic centered device, straight-on view",
    descriptionKey: "Classic centered device, straight-on view",
    device: { x: 0.5, y: 0.55, scale: 0.7, rotation: 0 },
    text: {
      title: { x: 0.5, y: 0.08, fontSize: 48, fontWeight: "700", align: "center", maxWidth: 0.8 },
      subtitle: { x: 0.5, y: 0.16, fontSize: 24, fontWeight: "400", align: "center", maxWidth: 0.7 },
      position: "top",
    },
    background: { defaultGradient: "purple-blue" },
  },
  {
    id: "perspective-3d",
    name: "3D Perspective",
    nameKey: "3D Perspective",
    category: "device",
    description: "Tilted device with perspective and shadow",
    descriptionKey: "Tilted device with perspective and shadow",
    device: {
      x: 0.55, y: 0.5, scale: 0.65, rotation: -5,
      perspective: { rotateX: 5, rotateY: -15, perspective: 1000 },
    },
    text: {
      title: { x: 0.2, y: 0.25, fontSize: 44, fontWeight: "700", align: "left", maxWidth: 0.35 },
      subtitle: { x: 0.2, y: 0.38, fontSize: 22, fontWeight: "400", align: "left", maxWidth: 0.35 },
      position: "left",
    },
    background: { defaultGradient: "berry" },
  },
  {
    id: "dual-device",
    name: "Dual Device",
    nameKey: "Dual Device",
    category: "device",
    description: "Two phones side by side",
    descriptionKey: "Two phones side by side",
    device: { x: 0.35, y: 0.55, scale: 0.55, rotation: -3 },
    device2: { x: 0.65, y: 0.55, scale: 0.55, rotation: 3 },
    text: {
      title: { x: 0.5, y: 0.06, fontSize: 42, fontWeight: "700", align: "center", maxWidth: 0.8 },
      subtitle: { x: 0.5, y: 0.14, fontSize: 22, fontWeight: "400", align: "center", maxWidth: 0.7 },
      position: "top",
    },
    background: { defaultGradient: "sunset" },
  },
  {
    id: "browser-window",
    name: "Browser Window",
    nameKey: "Browser Window",
    category: "device",
    description: "Clean browser frame for web screenshots",
    descriptionKey: "Clean browser frame for web screenshots",
    device: { x: 0.5, y: 0.55, scale: 0.8, rotation: 0 },
    text: {
      title: { x: 0.5, y: 0.06, fontSize: 40, fontWeight: "700", align: "center", maxWidth: 0.8 },
      subtitle: { x: 0.5, y: 0.14, fontSize: 20, fontWeight: "400", align: "center", maxWidth: 0.7 },
      position: "top",
    },
    background: { defaultGradient: "aqua" },
  },
  {
    id: "hero-banner",
    name: "Hero Banner",
    nameKey: "Hero Banner",
    category: "marketing",
    description: "Bold headline with device mockup",
    descriptionKey: "Bold headline with device mockup",
    device: { x: 0.65, y: 0.55, scale: 0.6, rotation: 0 },
    text: {
      title: { x: 0.25, y: 0.3, fontSize: 52, fontWeight: "800", align: "left", maxWidth: 0.4 },
      subtitle: { x: 0.25, y: 0.5, fontSize: 24, fontWeight: "400", align: "left", maxWidth: 0.4 },
      position: "left",
    },
    background: { defaultGradient: "deep-space" },
  },
  {
    id: "feature-tour",
    name: "Feature Tour",
    nameKey: "Feature Tour",
    category: "marketing",
    description: "Icon + title + description with screenshot",
    descriptionKey: "Icon + title + description with screenshot",
    device: { x: 0.6, y: 0.5, scale: 0.6, rotation: 0 },
    text: {
      title: { x: 0.2, y: 0.35, fontSize: 36, fontWeight: "700", align: "left", maxWidth: 0.35 },
      subtitle: { x: 0.2, y: 0.48, fontSize: 18, fontWeight: "400", align: "left", maxWidth: 0.35 },
      position: "left",
    },
    background: { defaultGradient: "emerald" },
  },
  {
    id: "minimal-clean",
    name: "Minimal Clean",
    nameKey: "Minimal Clean",
    category: "minimal",
    description: "Simple background with centered device",
    descriptionKey: "Simple background with centered device",
    device: { x: 0.5, y: 0.5, scale: 0.75, rotation: 0 },
    text: {
      title: { x: 0.5, y: 0.06, fontSize: 36, fontWeight: "600", align: "center", maxWidth: 0.8 },
      subtitle: { x: 0.5, y: 0.13, fontSize: 18, fontWeight: "400", align: "center", maxWidth: 0.7 },
      position: "top",
    },
    background: { defaultGradient: "fresh-air" },
  },
  {
    id: "gradient-bold",
    name: "Gradient Bold",
    nameKey: "Gradient Bold",
    category: "minimal",
    description: "Vibrant gradient with floating device",
    descriptionKey: "Vibrant gradient with floating device",
    device: { x: 0.5, y: 0.55, scale: 0.65, rotation: 5 },
    text: {
      title: { x: 0.5, y: 0.08, fontSize: 46, fontWeight: "800", align: "center", maxWidth: 0.8 },
      subtitle: { x: 0.5, y: 0.17, fontSize: 22, fontWeight: "400", align: "center", maxWidth: 0.7 },
      position: "top",
    },
    background: { defaultGradient: "flamingo" },
  },
  {
    id: "dark-mode",
    name: "Dark Elegance",
    nameKey: "Dark Elegance",
    category: "minimal",
    description: "Dark background with subtle glow",
    descriptionKey: "Dark background with subtle glow",
    device: { x: 0.5, y: 0.55, scale: 0.7, rotation: 0 },
    text: {
      title: { x: 0.5, y: 0.08, fontSize: 44, fontWeight: "700", align: "center", maxWidth: 0.8 },
      subtitle: { x: 0.5, y: 0.16, fontSize: 22, fontWeight: "400", align: "center", maxWidth: 0.7 },
      position: "top",
    },
    background: { defaultGradient: "midnight" },
  },
  {
    id: "multi-screen",
    name: "Multi Screen",
    nameKey: "Multi Screen",
    category: "device",
    description: "Panoramic multi-screenshot layout",
    descriptionKey: "Panoramic multi-screenshot layout",
    device: { x: 0.5, y: 0.5, scale: 0.8, rotation: 0 },
    text: {
      title: { x: 0.5, y: 0.06, fontSize: 40, fontWeight: "700", align: "center", maxWidth: 0.8 },
      subtitle: { x: 0.5, y: 0.14, fontSize: 20, fontWeight: "400", align: "center", maxWidth: 0.7 },
      position: "top",
    },
    background: { defaultGradient: "ocean-blue" },
  },
];

export function getTemplate(id: string): TemplateConfig {
  return templates.find((t) => t.id === id) ?? templates[0];
}

export function getTemplatesByCategory(
  category: TemplateConfig["category"]
): TemplateConfig[] {
  return templates.filter((t) => t.category === category);
}
