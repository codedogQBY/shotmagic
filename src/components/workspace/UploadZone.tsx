"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";
import { useProjectStore } from "@/store/useProjectStore";
import { fileToObjectURL, getImageDimensions } from "@/lib/utils/imageLoader";
import { isSupportedImage } from "@/lib/utils/detectType";
import { Upload, Image } from "lucide-react";

export default function UploadZone() {
  const t = useTranslations("workspace");
  const setScreenshot = useProjectStore((s) => s.setScreenshot);

  const handleFiles = useCallback(
    async (files: FileList | File[]) => {
      const file = Array.from(files).find(isSupportedImage);
      if (!file) return;
      const url = fileToObjectURL(file);
      const dims = await getImageDimensions(file);
      setScreenshot(url, dims.width, dims.height);
    },
    [setScreenshot]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const onPaste = useCallback(
    (e: React.ClipboardEvent) => {
      const items = e.clipboardData.items;
      const files: File[] = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith("image/")) {
          const file = items[i].getAsFile();
          if (file) files.push(file);
        }
      }
      if (files.length) handleFiles(files);
    },
    [handleFiles]
  );

  const onFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) handleFiles(e.target.files);
    },
    [handleFiles]
  );

  return (
    <div
      className="flex flex-col items-center justify-center min-h-[400px] border-2 border-dashed border-[#FFFFFF15] rounded-2xl bg-[#FFFFFF06] hover:bg-[#FFFFFF0A] hover:border-[#7C3AED60] transition-all cursor-pointer p-8"
      onDrop={onDrop}
      onDragOver={(e) => e.preventDefault()}
      onPaste={onPaste}
      onClick={() => document.getElementById("file-input")?.click()}
    >
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#7C3AED20] mb-6">
        <Upload className="h-8 w-8 text-[#A78BFA]" />
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">
        {t("uploadTitle")}
      </h3>
      <p className="text-text-secondary mb-4 text-center">{t("uploadDesc")}</p>
      <p className="text-sm text-[#FFFFFF30]">{t("uploadHint")}</p>
      <input
        id="file-input"
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        onChange={onFileInput}
        className="hidden"
      />
    </div>
  );
}
