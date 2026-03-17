import JSZip from "jszip";
import { downloadBlob } from "@/lib/canvas/exporter";

/**
 * Create a ZIP file from blobs and download it.
 */
export async function createAndDownloadZip(
  files: { name: string; blob: Blob }[]
): Promise<void> {
  const zip = new JSZip();

  for (const file of files) {
    zip.file(file.name, file.blob);
  }

  const zipBlob = await zip.generateAsync({ type: "blob" });
  downloadBlob(zipBlob, "shotmagic-export.zip");
}
