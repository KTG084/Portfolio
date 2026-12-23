"use client";

import dynamic from "next/dynamic";
import { Download } from "lucide-react";
import WindowControl from "@/components/WindowControl";
import WindowWrapper from "@/HOC/WindowWrapper";
import { resumes, type ResumeKey } from "@/data/portfolio";
import useWindowStore from "@/store/window";

const PdfViewer = dynamic(() => import("@/components/PdfViewer"), { ssr: false });

const createResume = (key: ResumeKey) => {
  const { title, label, file } = resumes[key];

  const Resume = () => {
    // The PDF engine is large, so it only loads once the window is opened.
    const isOpen = useWindowStore((s) => s.windows[key].isOpen);
    return (
      <>
        <div className="window-header">
          <WindowControl target={key} />
          <h2>{title}</h2>
          <a href={file} download className="icon" aria-label={`Download ${label}`}>
            <Download size={18} />
          </a>
        </div>
        <div className="window-body bg-gray-200">{isOpen && <PdfViewer file={file} />}</div>
      </>
    );
  };

  return WindowWrapper(Resume, key, label);
};

export const ResumeWindow = createResume("resume");
export const ResumeDAWindow = createResume("resumeDA");
