import { locations, type FileNode } from "@/lib/files";
import useSystemStore from "@/store/system";
import useWindowStore from "@/store/window";

/** One place that knows how to open anything: Finder, Spotlight, the dock and the terminal all use it. */
export const openNode = (node: FileNode) => {
  const win = useWindowStore.getState();
  switch (node.kind) {
    case "folder":
      useSystemStore.getState().setFolder(node);
      return win.openWindow("finder");
    case "txt":
      return win.openText(node);
    case "img":
      return win.openImage(node);
    case "pdf":
      return win.openWindow(node.window);
    case "url":
      window.open(node.href, "_blank", "noopener,noreferrer");
  }
};

export const openLocation = (key: keyof typeof locations) => openNode(locations[key]);
