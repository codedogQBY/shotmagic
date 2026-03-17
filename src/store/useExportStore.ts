import { create } from "zustand";

interface ExportState {
  selectedPlatformIds: string[];
  format: "png" | "jpg" | "webp";
  quality: number;
  scale: number;
  isExporting: boolean;
  progress: number;
}

interface ExportActions {
  togglePlatform: (id: string) => void;
  selectAllPlatforms: (ids: string[]) => void;
  deselectAllPlatforms: () => void;
  setFormat: (format: ExportState["format"]) => void;
  setQuality: (quality: number) => void;
  setScale: (scale: number) => void;
  setExporting: (isExporting: boolean) => void;
  setProgress: (progress: number) => void;
}

export const useExportStore = create<ExportState & ExportActions>((set) => ({
  selectedPlatformIds: [],
  format: "png",
  quality: 0.92,
  scale: 2,
  isExporting: false,
  progress: 0,

  togglePlatform: (id) =>
    set((state) => ({
      selectedPlatformIds: state.selectedPlatformIds.includes(id)
        ? state.selectedPlatformIds.filter((p) => p !== id)
        : [...state.selectedPlatformIds, id],
    })),
  selectAllPlatforms: (ids) => set({ selectedPlatformIds: ids }),
  deselectAllPlatforms: () => set({ selectedPlatformIds: [] }),
  setFormat: (format) => set({ format }),
  setQuality: (quality) => set({ quality }),
  setScale: (scale) => set({ scale }),
  setExporting: (isExporting) => set({ isExporting }),
  setProgress: (progress) => set({ progress }),
}));
