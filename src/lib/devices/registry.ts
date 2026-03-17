export interface DeviceConfig {
  id: string;
  name: string;
  type: "phone" | "tablet" | "laptop" | "browser" | "terminal";
  frameSvg: string; // path to SVG in /public/devices/
  // Screen rect within the SVG frame (in SVG coordinate space)
  screenRect: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  // Full SVG dimensions
  frameWidth: number;
  frameHeight: number;
}

export const devices: DeviceConfig[] = [
  {
    id: "iphone16",
    name: "iPhone 16 Pro",
    type: "phone",
    frameSvg: "/devices/iphone16.svg",
    screenRect: { x: 18, y: 18, width: 244, height: 528 },
    frameWidth: 280,
    frameHeight: 564,
  },
  {
    id: "pixel9",
    name: "Pixel 9",
    type: "phone",
    frameSvg: "/devices/pixel9.svg",
    screenRect: { x: 16, y: 16, width: 248, height: 532 },
    frameWidth: 280,
    frameHeight: 564,
  },
  {
    id: "macbook",
    name: "MacBook Pro",
    type: "laptop",
    frameSvg: "/devices/macbook.svg",
    screenRect: { x: 68, y: 20, width: 664, height: 415 },
    frameWidth: 800,
    frameHeight: 480,
  },
  {
    id: "ipad",
    name: "iPad Pro",
    type: "tablet",
    frameSvg: "/devices/ipad.svg",
    screenRect: { x: 24, y: 24, width: 432, height: 576 },
    frameWidth: 480,
    frameHeight: 624,
  },
  {
    id: "browser",
    name: "Chrome Browser",
    type: "browser",
    frameSvg: "/devices/browser.svg",
    screenRect: { x: 1, y: 40, width: 798, height: 439 },
    frameWidth: 800,
    frameHeight: 480,
  },
];

export function getDevice(id: string): DeviceConfig {
  return devices.find((d) => d.id === id) ?? devices[0];
}

export function getDevicesByType(type: DeviceConfig["type"]): DeviceConfig[] {
  return devices.filter((d) => d.type === type);
}
