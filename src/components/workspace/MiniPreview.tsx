"use client";

import { useEffect, useRef } from "react";
import { renderToCanvas, RenderConfig } from "@/lib/canvas/renderer";

interface MiniPreviewProps {
  config: RenderConfig;
  displayWidth: number;
  displayHeight: number;
  className?: string;
}

/**
 * Renders a real mini preview of a promo image using the offscreen renderer.
 * Used in template cards and export preview grid.
 */
export default function MiniPreview({
  config,
  displayWidth,
  displayHeight,
  className = "",
}: MiniPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;

    // Render at a small size for preview performance (max 400px on longest side)
    const maxDim = 400;
    const aspect = config.width / config.height;
    const previewW = aspect >= 1 ? maxDim : Math.round(maxDim * aspect);
    const previewH = aspect >= 1 ? Math.round(maxDim / aspect) : maxDim;

    const previewConfig = { ...config, width: previewW, height: previewH };

    renderToCanvas(previewConfig, 1)
      .then((rendered) => {
        if (cancelled || !canvasRef.current) return;
        const ctx = canvasRef.current.getContext("2d")!;
        canvasRef.current.width = displayWidth * 2; // retina
        canvasRef.current.height = displayHeight * 2;
        ctx.scale(2, 2);
        ctx.drawImage(rendered, 0, 0, displayWidth, displayHeight);
      })
      .catch(() => {
        // Fallback: draw gradient background only
        if (cancelled || !canvasRef.current) return;
        const ctx = canvasRef.current.getContext("2d")!;
        canvasRef.current.width = displayWidth * 2;
        canvasRef.current.height = displayHeight * 2;
        ctx.scale(2, 2);
        ctx.fillStyle = "#667eea";
        ctx.fillRect(0, 0, displayWidth, displayHeight);
      });

    return () => {
      cancelled = true;
    };
  }, [config, displayWidth, displayHeight]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: displayWidth, height: displayHeight }}
      className={`rounded-lg ${className}`}
    />
  );
}
