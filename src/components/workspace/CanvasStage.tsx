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
  const [containerSize, setContainerSize] = useState({
    width: 800,
    height: 600,
  });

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

  const scaleX = containerSize.width / canvasWidth;
  const scaleY = containerSize.height / canvasHeight;
  const fitScale = Math.min(scaleX, scaleY) * 0.85;
  const displayScale = fitScale * zoom;

  const currentTemplate = getTemplate(templateId);
  const perspective = currentTemplate.device.perspective;

  return (
    <div
      ref={containerRef}
      className="flex-1 flex items-center justify-center overflow-hidden relative"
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
          className="rounded-[20px] overflow-hidden shadow-[0_16px_50px_rgba(0,0,0,0.3)]"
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
