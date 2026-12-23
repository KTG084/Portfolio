"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Check, Search } from "lucide-react";
import Clock from "@/components/Clock";
import { profile, resumes } from "@/data/portfolio";
import { openLocation, openNode } from "@/lib/actions";
import { aboutFile } from "@/lib/files";
import useSystemStore, { wallpapers } from "@/store/system";
import useWindowStore from "@/store/window";

const Navbar = () => {
  const openWindow = useWindowStore((s) => s.openWindow);
  const { wallpaper, setWallpaper, setSpotlight } = useSystemStore();
  const [panelOpen, setPanelOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panelOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) setPanelOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanelOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [panelOpen]);

  return (
    <nav aria-label="Menu bar">
      <div>
        <Image src="/images/logo.svg" alt="" width={18} height={18} className="brightness-0 invert" />
        <button type="button" className="font-bold" onClick={() => openNode(aboutFile)}>
          {profile.shortName}&apos;s Portfolio
        </button>
        <ul className="max-md:hidden">
          <li>
            <button type="button" onClick={() => openLocation("work")}>Projects</button>
          </li>
          <li>
            <button type="button" onClick={() => openWindow("contact")}>Contact</button>
          </li>
          <li>
            <button type="button" onClick={() => openWindow("resume")}>{resumes.resume.label}</button>
          </li>
          <li>
            <button type="button" onClick={() => openWindow("resumeDA")}>{resumes.resumeDA.label}</button>
          </li>
        </ul>
      </div>

      <div>
        <button type="button" className="menu-icon" aria-label="Search (Ctrl or Cmd + K)" onClick={() => setSpotlight(true)}>
          <Search size={16} />
        </button>

        <div ref={panelRef} className="relative">
          <button
            type="button"
            className="menu-icon"
            aria-label="Change wallpaper"
            aria-expanded={panelOpen}
            onClick={() => setPanelOpen((open) => !open)}
          >
            <Image src="/icons/mode.svg" alt="" width={16} height={16} className="brightness-0 invert" />
          </button>

          {panelOpen && (
            <div className="control-center">
              <p>Wallpaper</p>
              <ul>
                {wallpapers.map(({ id, name, preview }) => (
                  <li key={id}>
                    <button type="button" aria-pressed={wallpaper === id} onClick={() => setWallpaper(id)}>
                      <span style={{ background: preview }}>{wallpaper === id && <Check size={18} />}</span>
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <span className="max-sm:hidden">
          <Clock />
        </span>
        <span className="sm:hidden">
          <Clock format="HH:mm" />
        </span>
      </div>
    </nav>
  );
};

export default Navbar;
