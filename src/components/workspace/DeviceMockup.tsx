"use client";

import { useEffect, useState } from "react";
import { Group, Image as KonvaImage, Rect } from "react-konva";
import { useProjectStore } from "@/store/useProjectStore";
import { getDevice, DeviceConfig } from "@/lib/devices/registry";
import { getTemplate } from "@/lib/canvas/templates";
import { loadImage } from "@/lib/utils/imageLoader";

/** Renders a single device frame + screenshot at given template position */
function SingleDevice({
  device,
  position,
  screenshotImg,
  frameImg,
  canvasWidth,
  canvasHeight,
}: {
  device: DeviceConfig;
  position: { x: number; y: number; scale: number; rotation: number };
  screenshotImg: HTMLImageElement | null;
  frameImg: HTMLImageElement | null;
  canvasWidth: number;
  canvasHeight: number;
}) {
  const frameAspect = device.frameWidth / device.frameHeight;
  const targetHeight = canvasHeight * position.scale;
  const targetWidth = targetHeight * frameAspect;

  const deviceX = canvasWidth * position.x - targetWidth / 2;
  const deviceY = canvasHeight * position.y - targetHeight / 2;

  const scaleX = targetWidth / device.frameWidth;
  const scaleY = targetHeight / device.frameHeight;

  // When rotated, offset from center so rotation pivots around device center
  const hasRotation = position.rotation !== 0;

  return (
    <Group
      x={hasRotation ? deviceX + targetWidth / 2 : deviceX}
      y={hasRotation ? deviceY + targetHeight / 2 : deviceY}
      scaleX={scaleX}
      scaleY={scaleY}
      rotation={position.rotation}
      offsetX={hasRotation ? device.frameWidth / 2 : 0}
      offsetY={hasRotation ? device.frameHeight / 2 : 0}
    >
      {/* Screenshot clipped to screen rect */}
      {screenshotImg && (
        <Group
          clipFunc={(ctx: any) => {
            const sr = device.screenRect;
            const borderRadius = device.type === "browser" ? 0 : 8;
            ctx.beginPath();
            if (borderRadius > 0) {
              ctx.moveTo(sr.x + borderRadius, sr.y);
              ctx.lineTo(sr.x + sr.width - borderRadius, sr.y);
              ctx.quadraticCurveTo(sr.x + sr.width, sr.y, sr.x + sr.width, sr.y + borderRadius);
              ctx.lineTo(sr.x + sr.width, sr.y + sr.height - borderRadius);
              ctx.quadraticCurveTo(sr.x + sr.width, sr.y + sr.height, sr.x + sr.width - borderRadius, sr.y + sr.height);
              ctx.lineTo(sr.x + borderRadius, sr.y + sr.height);
              ctx.quadraticCurveTo(sr.x, sr.y + sr.height, sr.x, sr.y + sr.height - borderRadius);
              ctx.lineTo(sr.x, sr.y + borderRadius);
              ctx.quadraticCurveTo(sr.x, sr.y, sr.x + borderRadius, sr.y);
            } else {
              ctx.rect(sr.x, sr.y, sr.width, sr.height);
            }
            ctx.closePath();
          }}
        >
          <KonvaImage
            image={screenshotImg}
            x={device.screenRect.x}
            y={device.screenRect.y}
            width={device.screenRect.width}
            height={device.screenRect.height}
          />
        </Group>
      )}

      {/* Device frame on top */}
      {frameImg && (
        <KonvaImage
          image={frameImg}
          x={0}
          y={0}
          width={device.frameWidth}
          height={device.frameHeight}
        />
      )}

      {/* Placeholder when no screenshot */}
      {!screenshotImg && (
        <Rect
          x={device.screenRect.x}
          y={device.screenRect.y}
          width={device.screenRect.width}
          height={device.screenRect.height}
          fill="#1a1a2e"
          cornerRadius={device.type === "browser" ? 0 : 8}
        />
      )}
    </Group>
  );
}

export default function DeviceMockup() {
  const screenshot = useProjectStore((s) => s.screenshot);
  const activeDeviceId = useProjectStore((s) => s.activeDeviceId);
  const activeTemplateId = useProjectStore((s) => s.activeTemplateId);
  const canvasWidth = useProjectStore((s) => s.canvasWidth);
  const canvasHeight = useProjectStore((s) => s.canvasHeight);

  const [frameImg, setFrameImg] = useState<HTMLImageElement | null>(null);
  const [screenshotImg, setScreenshotImg] = useState<HTMLImageElement | null>(null);

  const device = getDevice(activeDeviceId);
  const template = getTemplate(activeTemplateId);

  // Load device frame SVG
  useEffect(() => {
    loadImage(device.frameSvg).then(setFrameImg).catch(() => setFrameImg(null));
  }, [device.frameSvg]);

  // Load screenshot
  useEffect(() => {
    if (screenshot) {
      loadImage(screenshot).then(setScreenshotImg).catch(() => setScreenshotImg(null));
    } else {
      setScreenshotImg(null);
    }
  }, [screenshot]);

  return (
    <>
      {/* Primary device */}
      <SingleDevice
        device={device}
        position={template.device}
        screenshotImg={screenshotImg}
        frameImg={frameImg}
        canvasWidth={canvasWidth}
        canvasHeight={canvasHeight}
      />

      {/* Second device for dual-device templates */}
      {template.device2 && (
        <SingleDevice
          device={device}
          position={template.device2}
          screenshotImg={screenshotImg}
          frameImg={frameImg}
          canvasWidth={canvasWidth}
          canvasHeight={canvasHeight}
        />
      )}
    </>
  );
}
