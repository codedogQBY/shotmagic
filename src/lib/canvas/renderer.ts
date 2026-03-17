import { loadImage } from "@/lib/utils/imageLoader";
import { getGradient, GradientPreset } from "@/lib/backgrounds/gradients";

export interface RenderConfig {
  width: number;
  height: number;
  // Background
  backgroundType: "gradient" | "solid";
  gradientId: string;
  solidColor: string;
  customGradientStart: string;
  customGradientEnd: string;
  customGradientAngle: number;
  // Device
  deviceFrameSvgUrl: string;
  screenshotUrl: string | null;
  deviceFrameWidth: number;
  deviceFrameHeight: number;
  screenRect: { x: number; y: number; width: number; height: number };
  deviceType: string;
  // Template device positions (normalized 0-1)
  devicePosition: { x: number; y: number; scale: number; rotation: number };
  device2Position?: { x: number; y: number; scale: number; rotation: number };
  // Text
  title: string;
  titleFontSize: number;
  titleColor: string;
  titleConfig: { x: number; y: number; fontWeight: string; align: string; maxWidth: number };
  subtitle: string;
  subtitleFontSize: number;
  subtitleColor: string;
  subtitleConfig: { x: number; y: number; fontWeight: string; align: string; maxWidth: number };
}

/**
 * Render a complete promo image to an offscreen canvas.
 * Includes background, device frame, screenshot, and text.
 */
export async function renderToCanvas(
  config: RenderConfig,
  scale: number = 1
): Promise<HTMLCanvasElement> {
  const { width: w, height: h } = config;

  const canvas = document.createElement("canvas");
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);

  // 1. Draw background
  drawBackground(ctx, w, h, config);

  // 2. Load images in parallel
  const [frameImg, screenshotImg] = await Promise.all([
    loadImage(config.deviceFrameSvgUrl).catch(() => null),
    config.screenshotUrl ? loadImage(config.screenshotUrl).catch(() => null) : Promise.resolve(null),
  ]);

  // 3. Draw device(s)
  drawDevice(ctx, w, h, config, config.devicePosition, frameImg, screenshotImg);
  if (config.device2Position) {
    drawDevice(ctx, w, h, config, config.device2Position, frameImg, screenshotImg);
  }

  // 4. Draw text
  drawText(ctx, w, h, config);

  return canvas;
}

function drawBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  config: RenderConfig
) {
  if (config.backgroundType === "solid") {
    ctx.fillStyle = config.solidColor;
    ctx.fillRect(0, 0, w, h);
  } else {
    const isCustom = config.gradientId === "__custom__";
    let colors: [string, string];
    let angle: number;

    if (isCustom) {
      colors = [config.customGradientStart, config.customGradientEnd];
      angle = config.customGradientAngle;
    } else {
      const gradient = getGradient(config.gradientId);
      colors = gradient.colors;
      angle = gradient.angle;
    }

    const angleRad = (angle * Math.PI) / 180;
    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);
    const grad = ctx.createLinearGradient(
      w / 2 - cos * w / 2,
      h / 2 - sin * h / 2,
      w / 2 + cos * w / 2,
      h / 2 + sin * h / 2
    );
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(1, colors[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }
}

function drawDevice(
  ctx: CanvasRenderingContext2D,
  canvasW: number,
  canvasH: number,
  config: RenderConfig,
  position: { x: number; y: number; scale: number; rotation: number },
  frameImg: HTMLImageElement | null,
  screenshotImg: HTMLImageElement | null
) {
  const { deviceFrameWidth, deviceFrameHeight, screenRect } = config;

  // Calculate scaled dimensions (keep aspect ratio)
  const frameAspect = deviceFrameWidth / deviceFrameHeight;
  const targetHeight = canvasH * position.scale;
  const targetWidth = targetHeight * frameAspect;

  const deviceX = canvasW * position.x - targetWidth / 2;
  const deviceY = canvasH * position.y - targetHeight / 2;

  const sx = targetWidth / deviceFrameWidth;
  const sy = targetHeight / deviceFrameHeight;

  ctx.save();

  // Apply rotation around device center
  if (position.rotation !== 0) {
    const cx = deviceX + targetWidth / 2;
    const cy = deviceY + targetHeight / 2;
    ctx.translate(cx, cy);
    ctx.rotate((position.rotation * Math.PI) / 180);
    ctx.translate(-cx, -cy);
  }

  ctx.translate(deviceX, deviceY);
  ctx.scale(sx, sy);

  // Draw screenshot clipped to screen rect
  if (screenshotImg) {
    ctx.save();
    const sr = screenRect;
    const br = config.deviceType === "browser" ? 0 : 8;
    if (br > 0) {
      roundedRect(ctx, sr.x, sr.y, sr.width, sr.height, br);
    } else {
      ctx.beginPath();
      ctx.rect(sr.x, sr.y, sr.width, sr.height);
    }
    ctx.clip();
    ctx.drawImage(screenshotImg, sr.x, sr.y, sr.width, sr.height);
    ctx.restore();
  } else {
    // Placeholder dark screen
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(screenRect.x, screenRect.y, screenRect.width, screenRect.height);
  }

  // Draw device frame on top
  if (frameImg) {
    ctx.drawImage(frameImg, 0, 0, deviceFrameWidth, deviceFrameHeight);
  }

  ctx.restore();
}

function drawText(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  config: RenderConfig
) {
  const scaleFactor = w / 1290;

  if (config.title) {
    const fontSize = config.titleFontSize * scaleFactor;
    ctx.fillStyle = config.titleColor;
    ctx.font = `${config.titleConfig.fontWeight} ${fontSize}px Inter, system-ui, sans-serif`;
    ctx.textAlign = config.titleConfig.align as CanvasTextAlign;

    const tx = w * config.titleConfig.x;
    const ty = h * config.titleConfig.y + fontSize;
    const maxWidth = w * config.titleConfig.maxWidth;

    wrapText(ctx, config.title, tx, ty, maxWidth, fontSize * 1.3);
  }

  if (config.subtitle) {
    const fontSize = config.subtitleFontSize * scaleFactor;
    ctx.fillStyle = config.subtitleColor;
    ctx.font = `${config.subtitleConfig.fontWeight} ${fontSize}px Inter, system-ui, sans-serif`;
    ctx.textAlign = config.subtitleConfig.align as CanvasTextAlign;

    const sx = w * config.subtitleConfig.x;
    const sy = h * config.subtitleConfig.y + fontSize;
    const maxWidth = w * config.subtitleConfig.maxWidth;

    wrapText(ctx, config.subtitle, sx, sy, maxWidth, fontSize * 1.3);
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  for (const word of words) {
    const testLine = line ? line + " " + word : word;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currentY);
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
