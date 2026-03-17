"use client";

import { Text } from "react-konva";
import { useProjectStore } from "@/store/useProjectStore";
import { getTemplate } from "@/lib/canvas/templates";

export default function TextOverlay() {
  const title = useProjectStore((s) => s.title);
  const subtitle = useProjectStore((s) => s.subtitle);
  const titleFontSize = useProjectStore((s) => s.titleFontSize);
  const subtitleFontSize = useProjectStore((s) => s.subtitleFontSize);
  const titleColor = useProjectStore((s) => s.titleColor);
  const subtitleColor = useProjectStore((s) => s.subtitleColor);
  const activeTemplateId = useProjectStore((s) => s.activeTemplateId);
  const canvasWidth = useProjectStore((s) => s.canvasWidth);
  const canvasHeight = useProjectStore((s) => s.canvasHeight);

  const template = getTemplate(activeTemplateId);
  const tc = template.text;

  // Scale font sizes relative to canvas
  const scaleFactor = canvasWidth / 1290; // normalize to iPhone width
  const scaledTitleSize = titleFontSize * scaleFactor;
  const scaledSubtitleSize = subtitleFontSize * scaleFactor;

  return (
    <>
      {title && (
        <Text
          text={title}
          x={canvasWidth * tc.title.x - (canvasWidth * tc.title.maxWidth) / 2}
          y={canvasHeight * tc.title.y}
          width={canvasWidth * tc.title.maxWidth}
          fontSize={scaledTitleSize}
          fontStyle={tc.title.fontWeight}
          fontFamily="Inter, system-ui, sans-serif"
          fill={titleColor}
          align={tc.title.align}
          wrap="word"
        />
      )}
      {subtitle && (
        <Text
          text={subtitle}
          x={canvasWidth * tc.subtitle.x - (canvasWidth * tc.subtitle.maxWidth) / 2}
          y={canvasHeight * tc.subtitle.y}
          width={canvasWidth * tc.subtitle.maxWidth}
          fontSize={scaledSubtitleSize}
          fontStyle={tc.subtitle.fontWeight}
          fontFamily="Inter, system-ui, sans-serif"
          fill={subtitleColor}
          align={tc.subtitle.align}
          wrap="word"
        />
      )}
    </>
  );
}
