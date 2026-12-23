"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { launchApp, dockApps } from "@/components/Dock";
import { profile, projects, resumes, socials, type ResumeKey } from "@/data/portfolio";
import { openNode } from "@/lib/actions";
import { aboutFile, projectFolder } from "@/lib/files";
import useSystemStore, { wallpapers } from "@/store/system";
import useWindowStore, { topWindow } from "@/store/window";

type Result = { id: string; title: string; hint: string; icon: string; keywords: string; run: () => void };

const external = (url: string) => () => void window.open(url, "_blank", "noopener,noreferrer");

const results: Result[] = [
  ...projects.map((p) => ({
    id: `project-${p.slug}`,
    title: p.name,
    hint: p.stack.slice(0, 3).join(" · "),
    icon: "/images/folder.png",
    keywords: `project ${p.group} ${p.stack.join(" ")}`,
    run: () => openNode(projectFolder(p)),
  })),
  ...dockApps.map((app) => ({
    id: `app-${app.id}`,
    title: app.name,
    hint: "App",
    icon: app.icon,
    keywords: app.id === "terminal" ? "skills tech stack" : app.id,
    run: () => launchApp(app.id),
  })),
  {
    id: "about",
    title: `About ${profile.shortName}`,
    hint: "Text file",
    icon: "/images/txt.png",
    keywords: "bio who me",
    run: () => openNode(aboutFile),
  },
  ...(Object.keys(resumes) as ResumeKey[]).map((key) => ({
    id: key,
    title: resumes[key].label,
    hint: "PDF",
    icon: "/images/pdf.png",
    keywords: "cv resume hire",
    run: () => useWindowStore.getState().openWindow(key),
  })),
  ...socials.map((s) => ({
    id: `social-${s.text}`,
    title: s.text,
    hint: "Opens in a new tab",
    icon: "/images/safari.png",
    keywords: "social link profile",
    run: external(s.link),
  })),
  ...wallpapers.map((w) => ({
    id: `wallpaper-${w.id}`,
    title: `Wallpaper: ${w.name}`,
    hint: "Change the background",
    icon: "/images/image.png",
    keywords: "theme background live",
    run: () => useSystemStore.getState().setWallpaper(w.id),
  })),
];

const Panel = () => {
  const setSpotlight = useSystemStore((s) => s.setSpotlight);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const matches = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return results
      .filter((r) => words.every((w) => `${r.title} ${r.hint} ${r.keywords}`.toLowerCase().includes(w)))
      .sort((a, b) => {
        const starts = (r: Result) => (words[0] && r.title.toLowerCase().includes(words[0]) ? 0 : 1);
        return starts(a) - starts(b);
      });
  }, [query]);

  useEffect(() => {
    listRef.current?.children[index]?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const run = (result?: Result) => {
    if (!result) return;
    setSpotlight(false);
    result.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      if (matches.length) setIndex((i) => (i + step + matches.length) % matches.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(matches[index]);
    }
  };

  return (
    <div className="spotlight-backdrop" onPointerDown={(e) => e.target === e.currentTarget && setSpotlight(false)}>
      <div className="spotlight" role="dialog" aria-label="Spotlight search">
        <div className="spotlight-input">
          <Search size={22} aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search projects, skills, links…"
            role="combobox"
            aria-expanded
            aria-controls="spotlight-results"
            aria-activedescendant={matches[index] ? `spot-${matches[index].id}` : undefined}
          />
          <kbd>esc</kbd>
        </div>
        <ul id="spotlight-results" role="listbox" ref={listRef}>
          {matches.map((r, i) => (
            <li
              key={r.id}
              id={`spot-${r.id}`}
              role="option"
              aria-selected={i === index}
              onPointerMove={() => setIndex(i)}
              onClick={() => run(r)}
            >
              <Image src={r.icon} alt="" width={28} height={28} />
              <span>{r.title}</span>
              <small>{r.hint}</small>
            </li>
          ))}
          {matches.length === 0 && <li className="empty">Nothing found for “{query}”</li>}
        </ul>
      </div>
    </div>
  );
};

/** Ctrl/Cmd + K opens Spotlight; Escape closes it, or else the window in front. */
const Spotlight = () => {
  const open = useSystemStore((s) => s.spotlightOpen);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const { spotlightOpen, setSpotlight } = useSystemStore.getState();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlight(!spotlightOpen);
      } else if (e.key === "Escape") {
        if (spotlightOpen) return setSpotlight(false);
        const { windows, closeWindow } = useWindowStore.getState();
        const top = topWindow(windows);
        if (top) closeWindow(top);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return open ? <Panel /> : null;
};

export default Spotlight;
