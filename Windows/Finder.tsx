"use client";

import Image from "next/image";
import clsx from "clsx";
import { ChevronLeft, Search } from "lucide-react";
import WindowControl from "@/components/WindowControl";
import WindowWrapper from "@/HOC/WindowWrapper";
import { openNode } from "@/lib/actions";
import { locations, projectFolders, type FolderNode } from "@/lib/files";
import useSystemStore from "@/store/system";

const SidebarList = ({ title, items }: { title: string; items: FolderNode[] }) => {
  const { folder, setFolder } = useSystemStore();
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              title={item.name}
              className={clsx(item.id === folder.id ? "active" : "not-active")}
              onClick={() => setFolder(item)}
            >
              <Image src={item.icon} alt="" width={17} height={17} />
              <span className="truncate">{item.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Finder = () => {
  const { folder, setFolder, setSpotlight } = useSystemStore();
  const isProject = folder.id.startsWith("project-");

  return (
    <>
      <div className="window-header">
        <WindowControl target="finder" />
        <h2 className="flex items-center justify-center gap-1">
          {isProject && (
            <button type="button" className="icon" aria-label="Back to all projects" onClick={() => setFolder(locations.work)}>
              <ChevronLeft size={18} />
            </button>
          )}
          <span className="truncate">{folder.name}</span>
        </h2>
        <button type="button" className="icon" aria-label="Search" onClick={() => setSpotlight(true)}>
          <Search size={18} />
        </button>
      </div>

      <div className="window-body finder-body">
        <div className="sidebar">
          <SidebarList title="Favorites" items={Object.values(locations)} />
          <SidebarList title="My Work" items={projectFolders} />
        </div>

        <ul className="content">
          {folder.children.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => openNode(item)}>
                <Image src={item.icon} alt="" width={64} height={64} />
                <span>{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default WindowWrapper(Finder, "finder", "Finder");
