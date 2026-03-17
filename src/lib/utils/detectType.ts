/**
 * Detect the type of screenshot based on dimensions.
 */
export function detectScreenshotType(
  width: number,
  height: number
): "mobile" | "tablet" | "desktop" | "unknown" {
  const ratio = width / height;

  // Portrait mobile (roughly 9:19.5 to 9:16)
  if (ratio >= 0.4 && ratio < 0.65) return "mobile";

  // Portrait tablet (roughly 3:4)
  if (ratio >= 0.65 && ratio < 0.85) return "tablet";

  // Landscape or desktop (16:9 to 16:10)
  if (ratio >= 1.2) return "desktop";

  // Square-ish could be tablet
  if (ratio >= 0.85 && ratio < 1.2) return "tablet";

  return "unknown";
}

/**
 * Check if a file is a supported image format.
 */
export function isSupportedImage(file: File): boolean {
  const supported = [
    "image/png",
    "image/jpeg",
    "image/webp",
    "image/svg+xml",
  ];
  return supported.includes(file.type);
}
