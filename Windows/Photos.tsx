"use client";

import Image from "next/image";
import WindowControl from "@/components/WindowControl";
import WindowWrapper from "@/HOC/WindowWrapper";
import { projects } from "@/data/portfolio";
import useWindowStore from "@/store/window";

const shots = projects.filter((p) => p.image);

const Photos = () => {
  const openImage = useWindowStore((s) => s.openImage);

  return (
    <>
      <div className="window-header">
        <WindowControl target="photos" />
        <h2>Gallery</h2>
      </div>

      <div className="window-body gallery">
        <ul>
          {shots.map((p) => (
            <li key={p.slug}>
              <button
                type="button"
                onClick={() =>
                  openImage({ id: `photo-${p.slug}`, kind: "img", name: p.name, icon: "/images/image.png", imageUrl: p.image! })
                }
              >
                <Image src={p.image!} alt={`Screenshot of ${p.name}`} width={520} height={325} />
                <span>{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default WindowWrapper(Photos, "photos", "Gallery");
