"use client";

import Image from "next/image";
import WindowControl from "@/components/WindowControl";
import WindowWrapper from "@/HOC/WindowWrapper";
import useWindowStore from "@/store/window";

const Imager = () => {
  const file = useWindowStore((s) => s.imageFile);

  return (
    <>
      <div className="window-header">
        <WindowControl target="imgfile" />
        <h2>{file?.name}</h2>
      </div>

      <div className="window-body preview">
        {file && (
          <Image key={file.id} src={file.imageUrl} alt={file.name} fill sizes="(max-width: 639px) 100vw, 1600px" className="object-contain" />
        )}
      </div>
    </>
  );
};

export default WindowWrapper(Imager, "imgfile", "Image preview");
