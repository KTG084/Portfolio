"use client";

import Image from "next/image";
import WindowControl from "@/components/WindowControl";
import WindowWrapper from "@/HOC/WindowWrapper";
import useWindowStore from "@/store/window";

const Text = () => {
  const file = useWindowStore((s) => s.textFile);

  return (
    <>
      <div className="window-header">
        <WindowControl target="txtfile" />
        <h2>{file?.name}</h2>
      </div>

      {file && (
        <div className="window-body space-y-5 p-6">
          {file.image && (
            <Image src={file.image} alt="" width={120} height={120} className="size-28 rounded-full object-cover" />
          )}
          {file.subtitle && <h3 className="text-lg font-semibold">{file.subtitle}</h3>}
          {file.stack && (
            <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
              {file.stack.map((s) => (
                <li key={s} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800">{s}</li>
              ))}
            </ul>
          )}
          <div className="space-y-3 text-base leading-relaxed text-gray-800">
            {file.description.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default WindowWrapper(Text, "txtfile", "Text viewer");
