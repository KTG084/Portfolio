import { profile, projects, resumes, type Project, type ResumeKey } from "@/data/portfolio";

/** Finder's file tree, generated from data/portfolio.ts. */
export type FileNode = { id: string; name: string; icon: string } & (
  | { kind: "folder"; children: FileNode[] }
  | { kind: "txt"; subtitle?: string; image?: string; description: string[]; stack?: string[] }
  | { kind: "img"; imageUrl: string }
  | { kind: "url"; href: string }
  | { kind: "pdf"; window: ResumeKey }
);

export type FolderNode = Extract<FileNode, { kind: "folder" }>;
export type TextNode = Extract<FileNode, { kind: "txt" }>;
export type ImageNode = Extract<FileNode, { kind: "img" }>;

const img = (id: string, name: string, imageUrl: string): ImageNode => ({
  id,
  name,
  imageUrl,
  icon: "/images/image.png",
  kind: "img",
});

export const projectFolder = (p: Project): FolderNode => ({
  id: `project-${p.slug}`,
  name: p.name,
  icon: "/images/folder.png",
  kind: "folder",
  children: [
    {
      id: `${p.slug}-txt`,
      name: "Overview.txt",
      icon: "/images/txt.png",
      kind: "txt",
      subtitle: p.name,
      stack: p.stack,
      description: p.description,
    },
    ...p.links.map(
      (l, i): FileNode => ({
        id: `${p.slug}-link-${i}`,
        name: l.label,
        icon: "/images/safari.png",
        kind: "url",
        href: l.url,
      }),
    ),
    ...(p.image ? [img(`${p.slug}-img`, `${p.slug}.png`, p.image)] : []),
  ],
});

export const projectFolders = projects.map(projectFolder);

export const aboutFile: TextNode = {
  id: "about-txt",
  name: "about-me.txt",
  icon: "/images/txt.png",
  kind: "txt",
  subtitle: "Meet the Developer Behind the Code",
  image: profile.photo,
  description: profile.about,
};

export const locations: Record<"work" | "about" | "resume" | "trash", FolderNode> = {
  work: { id: "work", name: "Work", icon: "/icons/work.svg", kind: "folder", children: projectFolders },
  about: {
    id: "about",
    name: "About me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
      aboutFile,
      img("me", "me.png", profile.photo),
      img("me-casual", "casual-me.png", "/images/me-casual.webp"),
      img("me-portrait", "portrait-me.png", "/images/me-portrait.webp"),
    ],
  },
  resume: {
    id: "resume",
    name: "Resumes",
    icon: "/icons/file.svg",
    kind: "folder",
    children: (Object.keys(resumes) as ResumeKey[]).map((key) => ({
      id: key,
      name: resumes[key].title,
      icon: "/images/pdf.png",
      kind: "pdf",
      window: key,
    })),
  },
  trash: {
    id: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
      img("trash-1", "trash1.png", "/images/trash-1.webp"),
      img("trash-2", "trash2.png", "/images/trash-2.webp"),
    ],
  },
};
