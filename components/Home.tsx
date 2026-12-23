"use client";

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
        <ul key={id} className={`folders-${id}`} aria-label={label}>
          {projects
            .filter((p) => p.group === id)
            .map((project) => (
              <li key={project.slug}>
                <button type="button" className="group folder" onClick={() => openNode(projectFolder(project))}>
                  <Image src="/images/folder.png" alt="" width={64} height={60} />
                  <span>{project.name}</span>
                </button>
              </li>
            ))}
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
