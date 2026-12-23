import { create } from "zustand";
import { locations, type FolderNode } from "@/lib/files";

export const wallpapers = [
  { id: "ocean", name: "Ocean", preview: "url(/images/wallpaper.webp) center / cover" },
  { id: "aurora", name: "Aurora", preview: "linear-gradient(160deg,#3a1c9b,#1f9d6b 55%,#050816)" },
  { id: "ferrofluid", name: "Ferrofluid", preview: "radial-gradient(circle at 35% 35%,#06b6d4,#4f46e5 45%,#04040c 75%)" },
] as const;

export type WallpaperId = (typeof wallpapers)[number]["id"];

const STORAGE_KEY = "portfolio-wallpaper";

type SystemStore = {
  wallpaper: WallpaperId;
  setWallpaper: (id: WallpaperId) => void;
  restoreWallpaper: () => void;
  spotlightOpen: boolean;
  setSpotlight: (open: boolean) => void;
  /** Folder that Finder is showing. */
  folder: FolderNode;
  setFolder: (folder: FolderNode) => void;
};

const useSystemStore = create<SystemStore>()((set) => ({
  wallpaper: "ocean",
  setWallpaper: (wallpaper) => {
    set({ wallpaper });
    try {
      localStorage.setItem(STORAGE_KEY, wallpaper);
    } catch {
      // Private mode: the choice just lasts for this visit.
    }
  },
  restoreWallpaper: () => {
    try {
      const saved = wallpapers.find((w) => w.id === localStorage.getItem(STORAGE_KEY));
      if (saved) set({ wallpaper: saved.id });
    } catch {
      // Keep the default.
    }
  },
  spotlightOpen: false,
  setSpotlight: (spotlightOpen) => set({ spotlightOpen }),
  folder: locations.work,
  setFolder: (folder) => set({ folder }),
}));

export default useSystemStore;
