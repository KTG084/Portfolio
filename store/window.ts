import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type { ImageNode, TextNode } from "@/lib/files";

const INITIAL_Z_INDEX = 1000;

export type WindowKey =
  | "finder"
  | "contact"
  | "resume"
  | "resumeDA"
  | "safari"
  | "photos"
  | "terminal"
  | "txtfile"
  | "imgfile";

const WINDOW_KEYS: WindowKey[] = [
  "finder",
  "contact",
  "resume",
  "resumeDA",
  "safari",
  "photos",
  "terminal",
  "txtfile",
  "imgfile",
];

export type WindowState = {
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
};

type Store = {
  windows: Record<WindowKey, WindowState>;
  textFile: TextNode | null;
  imageFile: ImageNode | null;
  nextZIndex: number;
  openWindow: (key: WindowKey) => void;
  openText: (file: TextNode) => void;
  openImage: (file: ImageNode) => void;
  closeWindow: (key: WindowKey) => void;
  focusWindow: (key: WindowKey) => void;
  minimizeWindow: (key: WindowKey) => void;
  toggleMaximize: (key: WindowKey) => void;
};

const closed = (): WindowState => ({
  isOpen: false,
  isMinimized: false,
  isMaximized: false,
  zIndex: INITIAL_Z_INDEX,
});

const useWindowStore = create<Store>()(
  immer((set, get) => ({
    windows: Object.fromEntries(WINDOW_KEYS.map((k) => [k, closed()])) as Record<WindowKey, WindowState>,
    textFile: null,
    imageFile: null,
    nextZIndex: INITIAL_Z_INDEX + 1,

    openWindow: (key) =>
      set((state) => {
        const win = state.windows[key];
        win.isOpen = true;
        win.isMinimized = false;
        win.zIndex = state.nextZIndex++;
      }),

    openText: (file) => {
      set({ textFile: file });
      get().openWindow("txtfile");
    },

    openImage: (file) => {
      set({ imageFile: file });
      get().openWindow("imgfile");
    },

    closeWindow: (key) =>
      set((state) => {
        state.windows[key] = closed();
      }),

    focusWindow: (key) =>
      set((state) => {
        const win = state.windows[key];
        if (win.zIndex !== state.nextZIndex - 1) win.zIndex = state.nextZIndex++;
      }),

    minimizeWindow: (key) =>
      set((state) => {
        state.windows[key].isMinimized = true;
      }),

    toggleMaximize: (key) =>
      set((state) => {
        const win = state.windows[key];
        win.isMaximized = !win.isMaximized;
      }),
  })),
);

/** The visible window on top, or null when the desktop is clear. */
export const topWindow = (windows: Record<WindowKey, WindowState>): WindowKey | null => {
  const visible = WINDOW_KEYS.filter((k) => windows[k].isOpen && !windows[k].isMinimized);
  return visible.sort((a, b) => windows[b].zIndex - windows[a].zIndex)[0] ?? null;
};

export default useWindowStore;
