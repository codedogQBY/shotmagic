import Konva from "konva";

/**
 * Export a Konva Stage to a blob.
 */
export function stageToBlob(
  stage: Konva.Stage,
  options: {
    format?: "png" | "jpg" | "webp";
    quality?: number;
    pixelRatio?: number;
  } = {}
): Promise<Blob> {
  const { format = "png", quality = 0.92, pixelRatio = 1 } = options;

  const mimeType =
    format === "jpg"
      ? "image/jpeg"
      : format === "webp"
        ? "image/webp"
        : "image/png";

  return new Promise((resolve, reject) => {
    try {
      const dataURL = stage.toDataURL({
        mimeType,
        quality,
        pixelRatio,
      });
      fetch(dataURL)
        .then((res) => res.blob())
        .then(resolve)
        .catch(reject);
    } catch (err) {
      reject(err);
    }
  });
}

/**
 * Download a blob as a file.
 */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Export the visible Konva stage directly (for single export from workspace).
 */
export async function exportStage(
  stageRef: React.RefObject<Konva.Stage | null>,
  options: {
    format?: "png" | "jpg" | "webp";
    quality?: number;
    pixelRatio?: number;
    filename?: string;
  } = {}
) {
  const stage = stageRef.current;
  if (!stage) return;

  const {
    format = "png",
    quality = 0.92,
    pixelRatio = 2,
    filename = `shotmagic-export.${format === "jpg" ? "jpg" : format}`,
  } = options;

  const blob = await stageToBlob(stage, { format, quality, pixelRatio });
  downloadBlob(blob, filename);
}
