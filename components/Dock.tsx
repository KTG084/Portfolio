"use client";

import { useRef } from "react";
import Image from "next/image";
import { Tooltip } from "react-tooltip";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { openLocation } from "@/lib/actions";
import useWindowStore, { topWindow, type WindowKey } from "@/store/window";

export const dockApps: { id: WindowKey | "trash"; name: string; icon: string }[] = [
  { id: "finder", name: "Projects", icon: "/images/finder.png" },
  { id: "safari", name: "Blog", icon: "/images/safari.png" },
  { id: "photos", name: "Gallery", icon: "/images/photos.png" },
  { id: "contact", name: "Contact", icon: "/images/contact.png" },
  { id: "terminal", name: "Terminal", icon: "/images/terminal.png" },
  { id: "trash", name: "Trash", icon: "/images/trash.png" },
];

export const launchApp = (id: WindowKey | "trash") => {
  if (id === "trash") return openLocation("trash");
  const { windows, openWindow, focusWindow, minimizeWindow } = useWindowStore.getState();
  const win = windows[id];
  if (!win.isOpen || win.isMinimized) return openWindow(id);
  // Same as macOS, plus a second click on the front app tucks it away.
  if (topWindow(windows) === id) return minimizeWindow(id);
  focusWindow(id);
};

export default function Dock() {
  const dockRef = useRef<HTMLDivElement | null>(null);
  const windows = useWindowStore((s) => s.windows);

  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const icons = Array.from(dock.querySelectorAll<HTMLElement>(".dock-icon"));

    const onMouseMove = (e: MouseEvent) => {
      icons.forEach((icon) => {
        const { left, width } = icon.getBoundingClientRect();
        const intensity = Math.exp(-(Math.abs(e.clientX - left - width / 2) ** 2.5) / 20000);
        gsap.to(icon, { scale: 1 + 0.25 * intensity, y: -15 * intensity, duration: 0.2, ease: "power1.out" });
      });
    };
    const reset = () => void gsap.to(icons, { scale: 1, y: 0, duration: 0.3, ease: "power1.out" });

    dock.addEventListener("mousemove", onMouseMove);
    dock.addEventListener("mouseleave", reset);
    return () => {
      dock.removeEventListener("mousemove", onMouseMove);
      dock.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <section id="dock" aria-label="Dock">
      <div ref={dockRef} className="dock-container">
        {dockApps.map(({ id, name, icon }) => {
          const isOpen = id !== "trash" && windows[id].isOpen;
          return (
            <div key={id} className="relative">
              <button
                type="button"
                className="dock-icon"
                aria-label={isOpen ? `${name} (open)` : name}
                data-tooltip-id="dock-tooltip"
                data-tooltip-content={name}
                data-tooltip-delay-show={150}
                onClick={() => launchApp(id)}
              >
                <Image src={icon} alt="" width={56} height={56} />
              </button>
              {isOpen && <span className="dock-dot" aria-hidden />}
            </div>
          );
        })}
        <Tooltip id="dock-tooltip" place="top" className="tooltip" />
      </div>
    </section>
  );
}
