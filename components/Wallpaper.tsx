"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import useSystemStore from "@/store/system";

const Aurora = dynamic(() => import("@/components/Aurora"), { ssr: false });
const Ferrofluid = dynamic(() => import("@/components/Ferrofluid"), { ssr: false });

// Constants, because a new array on every render would restart the WebGL scene.
const AURORA_COLORS = ["#5227FF", "#2dd4a7", "#5227FF"];
const FLUID_COLORS = ["#4F46E5", "#06B6D4", "#E0F2FE"];

const Wallpaper = () => {
  const wallpaper = useSystemStore((s) => s.wallpaper);
  const restoreWallpaper = useSystemStore((s) => s.restoreWallpaper);
  const [still, setStill] = useState(false);

  useEffect(() => {
    restoreWallpaper();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, [restoreWallpaper]);

  return (
    <div className="wallpaper" aria-hidden>
      {wallpaper === "aurora" && !still && (
        <div className="live-wallpaper bg-[#050816]">
          <Aurora colorStops={AURORA_COLORS} amplitude={1.1} blend={0.6} speed={0.6} />
        </div>
      )}
      {wallpaper === "ferrofluid" && !still && (
        <div className="live-wallpaper bg-[#04040c]">
          <Ferrofluid colors={FLUID_COLORS} speed={0.35} opacity={0.75} dpr={1} />
        </div>
      )}
    </div>
  );
};

export default Wallpaper;
