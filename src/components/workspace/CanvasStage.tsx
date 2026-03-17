"use client";

import { useRef, useEffect, useState } from "react";
import { Stage, Layer } from "react-konva";
import { useProjectStore } from "@/store/useProjectStore";
import { getTemplate } from "@/lib/canvas/templates";
import BackgroundLayer from "./BackgroundLayer";
import DeviceMockup from "./DeviceMockup";
import TextOverlay from "./TextOverlay";

interface CanvasStageProps {
  stageRef?: React.RefObject<any>;
}

export default function CanvasStage({ stageRef }: CanvasStageProps) {
  const canvasWidth = useProjectStore((s) => s.canvasWidth);
  const canvasHeight = useProjectStore((s) => s.canvasHeight);
  const zoom = useProjectStore((s) => s.zoom);
  const templateId = useProjectStore((s) => s.activeTemplateId);

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setContainerSize({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Calculate scale to fit canvas in container
  const scaleX = containerSize.width / canvasWidth;
  const scaleY = containerSize.height / canvasHeight;
  const fitScale = Math.min(scaleX, scaleY) * 0.9; // 90% of available space
  const displayScale = fitScale * zoom;

  const currentTemplate = getTemplate(templateId);
  const perspective = currentTemplate.device.perspective;

  return (
    <div
      ref={containerRef}
      className="flex-1 flex items-center justify-center bg-gray-100 overflow-hidden relative"
    >
      <div
        style={
          perspective
            ? {
                perspective: `${perspective.perspective}px`,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
      >
        <div
          style={
            perspective
              ? {
                  transform: `rotateX(${perspective.rotateX}deg) rotateY(${perspective.rotateY}deg)`,
                  transformStyle: "preserve-3d",
                }
              : undefined
          }
        >
          <Stage
            ref={stageRef}
            width={canvasWidth * displayScale}
            height={canvasHeight * displayScale}
            scaleX={displayScale}
            scaleY={displayScale}
          >
            <Layer>
              <BackgroundLayer />
              <DeviceMockup />
              <TextOverlay />
            </Layer>
          </Stage>
        </div>
      </div>
    </div>
  );
}
