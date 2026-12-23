"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { Draggable } from "@/lib/gsap";
import { openNode } from "@/lib/actions";
import { aboutFile, projectFolder } from "@/lib/files";
import { projects, resumes } from "@/data/portfolio";

const groups = [
  { id: "dev", label: "Full-stack and AI projects" },
  { id: "data", label: "Data projects" },
] as const;

/**
 * Where each folder sits on the desktop, by project slug.
 * x = centre of the folder, y = its top. Percentages keep the layout the same on
 * every screen size, and the pixel part keeps folders from overlapping on short screens.
 */
const spots: Record<string, { x: string; y: string }> = {
  // Left side
  ats: { x: "21.2%", y: "5.2%" },
  upload: { x: "21.2%", y: "max(19%, 5.2% + 98px)" },
  rag: { x: "12.9%", y: "max(32.5%, 5.2% + 196px)" },
  leaderboard: { x: "12.9%", y: "max(46%, 5.2% + 294px)" },
  // Right side
  retail: { x: "76.2%", y: "14.1%" },
  warehouse: { x: "76.2%", y: "max(28.8%, 14.1% + 98px)" },
  blinkit: { x: "89.4%", y: "14.7%" },
  "credit-card": { x: "86.8%", y: "max(42.2%, 14.1% + 196px)" },
  swiggy: { x: "81.9%", y: "max(61.4%, 14.1% + 306px)" },
};

/** New projects without a spot line up near the bottom until you give them one. */
const spotFor = (slug: string) => {
  const spot = spots[slug];
  if (spot) return spot;
  const extra = projects.filter((p) => !spots[p.slug]).findIndex((p) => p.slug === slug);
  return { x: `${10 + (extra % 9) * 10}%`, y: "80%" };
};

/** Desktop folders. On phones the same list becomes a home-screen grid (see globals.css). */
const Home = () => {
  useGSAP(() => {
    if (window.matchMedia("(max-width: 639px)").matches) return;
    const drags = Draggable.create(".folder", { bounds: "#desktop", zIndexBoost: false, dragClickables: true });
    return () => drags.forEach((d) => d.kill());
  }, []);

  return (
    <section id="home" aria-label="Desktop">
      {groups.map(({ id, label }) => (
        <ul key={id} className={`folders-${id} lg:static`} aria-label={label}>
          {projects
            .filter((p) => p.group === id)
            .map((project) => {
              const { x, y } = spotFor(project.slug);
              return (
                <li
                  key={project.slug}
                  className="lg:absolute lg:top-(--y) lg:left-[calc(var(--x)-4rem)]"
                  style={{ "--x": x, "--y": y } as CSSProperties}
                >
                  <button type="button" className="group folder" onClick={() => openNode(projectFolder(project))}>
                    <Image src="/images/folder.png" alt="" width={64} height={60} />
                    <span>{project.name}</span>
                  </button>
                </li>
              );
            })}
        </ul>
      ))}

      <ul className="phone-only" aria-label="Files">
        <li>
          <button type="button" className="group folder" onClick={() => openNode(aboutFile)}>
            <Image src="/images/txt.png" alt="" width={44} height={60} />
            <span>About me</span>
          </button>
        </li>
        {(["resume", "resumeDA"] as const).map((key) => (
          <li key={key}>
            <a className="group folder" href={resumes[key].file} target="_blank" rel="noopener noreferrer">
              <Image src="/images/pdf.png" alt="" width={60} height={60} />
              <span>{resumes[key].label}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Home;