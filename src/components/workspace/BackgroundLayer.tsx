"use client";

import { Rect } from "react-konva";
import { getGradient } from "@/lib/backgrounds/gradients";
import { useProjectStore } from "@/store/useProjectStore";

export default function BackgroundLayer() {
  const bgType = useProjectStore((s) => s.backgroundType);
  const gradientId = useProjectStore((s) => s.gradientId);
  const solidColor = useProjectStore((s) => s.solidColor);
  const customStart = useProjectStore((s) => s.customGradientStart);
  const customEnd = useProjectStore((s) => s.customGradientEnd);
  const customAngle = useProjectStore((s) => s.customGradientAngle);
  const canvasWidth = useProjectStore((s) => s.canvasWidth);
  const canvasHeight = useProjectStore((s) => s.canvasHeight);

  if (bgType === "solid") {
    return (
      <Rect x={0} y={0} width={canvasWidth} height={canvasHeight} fill={solidColor} />
    );
  }

  // Support custom gradient (from auto-extract) or preset
  const isCustom = gradientId === "__custom__";
  const colors: [string, string] = isCustom
    ? [customStart, customEnd]
    : getGradient(gradientId).colors;
  const angle = isCustom ? customAngle : getGradient(gradientId).angle;

  const angleRad = (angle * Math.PI) / 180;
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);

  return (
    <Rect
      x={0}
      y={0}
      width={canvasWidth}
      height={canvasHeight}
      fillLinearGradientStartPoint={{
        x: canvasWidth / 2 - cos * canvasWidth / 2,
        y: canvasHeight / 2 - sin * canvasHeight / 2,
      }}
      fillLinearGradientEndPoint={{
        x: canvasWidth / 2 + cos * canvasWidth / 2,
        y: canvasHeight / 2 + sin * canvasHeight / 2,
      }}
      fillLinearGradientColorStops={[0, colors[0], 1, colors[1]]}
    />
  );
}
