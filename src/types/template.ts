export interface TemplateConfig {
  id: string;
  name: string;
  nameKey: string;
  category: "device" | "marketing" | "minimal";
  description: string;
  descriptionKey: string;
  thumbnail?: string;
  // Normalized positions (0-1 range, relative to canvas)
  device: {
    x: number;
    y: number;
    scale: number;
    rotation: number;
    perspective?: {
      rotateX: number;
      rotateY: number;
      perspective: number;
    };
  };
  // Second device for dual-device templates
  device2?: {
    x: number;
    y: number;
    scale: number;
    rotation: number;
  };
  text: {
    title: {
      x: number;
      y: number;
      fontSize: number;
      fontWeight: string;
      align: "left" | "center" | "right";
      maxWidth: number;
    };
    subtitle: {
      x: number;
      y: number;
      fontSize: number;
      fontWeight: string;
      align: "left" | "center" | "right";
      maxWidth: number;
    };
    position: "top" | "bottom" | "left" | "right" | "overlay";
  };
  background: {
    defaultGradient: string;
  };
}
