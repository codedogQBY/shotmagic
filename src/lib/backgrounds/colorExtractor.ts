/**
 * Extract dominant colors from an image using canvas sampling.
 */
export function extractDominantColors(
  imageUrl: string
): Promise<[string, string]> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const size = 50; // sample at small size for speed
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, size, size);

      const data = ctx.getImageData(0, 0, size, size).data;
      const colors: Record<string, number> = {};

      // Sample every 4th pixel
      for (let i = 0; i < data.length; i += 16) {
        const r = Math.round(data[i] / 32) * 32;
        const g = Math.round(data[i + 1] / 32) * 32;
        const b = Math.round(data[i + 2] / 32) * 32;
        const key = `${r},${g},${b}`;
        colors[key] = (colors[key] || 0) + 1;
      }

      const sorted = Object.entries(colors).sort((a, b) => b[1] - a[1]);
      const primary = sorted[0]?.[0] ?? "128,128,255";
      const secondary = sorted[1]?.[0] ?? sorted[0]?.[0] ?? "64,64,200";

      const toHex = (c: string) => {
        const [r, g, b] = c.split(",").map(Number);
        return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
      };

      resolve([toHex(primary), toHex(secondary)]);
    };
    img.onerror = () => resolve(["#667eea", "#764ba2"]);
    img.src = imageUrl;
  });
}
