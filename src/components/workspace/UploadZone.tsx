"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";
import { useProjectStore } from "@/store/useProjectStore";
import { fileToObjectURL, getImageDimensions } from "@/lib/utils/imageLoader";
import { isSupportedImage } from "@/lib/utils/detectType";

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
      className="flex flex-col items-center justify-center h-full min-h-[400px] border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 hover:bg-gray-100 hover:border-violet-400 transition-all cursor-pointer p-8"
      onDrop={onDrop}
      onDragOver={(e) => e.preventDefault()}
      onPaste={onPaste}
      onClick={() => document.getElementById("file-input")?.click()}
    >
      <div className="text-6xl mb-4">📸</div>
      <h3 className="text-xl font-semibold text-gray-700 mb-2">
        {t("uploadTitle")}
      </h3>
      <p className="text-gray-500 mb-4 text-center">{t("uploadDesc")}</p>
      <p className="text-sm text-gray-400">{t("uploadHint")}</p>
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
