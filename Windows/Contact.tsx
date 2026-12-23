"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import WindowControl from "@/components/WindowControl";
import WindowWrapper from "@/HOC/WindowWrapper";
import { profile, socials } from "@/data/portfolio";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <div className="window-header">
        <WindowControl target="contact" />
        <h2>Contact Me</h2>
      </div>

      <div className="window-body space-y-4 p-6 text-center">
        <Image src={profile.photo} alt={profile.name} width={160} height={160} className="mx-auto size-36 rounded-full object-cover" />
        <h3 className="text-xl font-semibold">Let&apos;s Connect</h3>
        <p className="text-gray-700">Let&apos;s join our tech minds and ace our journeys. I&apos;m in.</p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:underline">{profile.phone}</a>
          <span className="flex items-center gap-2">
            <a href={`mailto:${profile.email}`} className="text-blue-700 underline">{profile.email}</a>
            <button type="button" className="icon" aria-label={copied ? "Email copied" : "Copy email"} onClick={copyEmail}>
              {copied ? <Check size={16} className="text-green-700" /> : <Copy size={16} />}
            </button>
          </span>
        </div>

        <ul className="socials">
          {socials.map(({ bg, link, icon, text }) => (
            <li key={text}>
              <a href={link} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: bg }}>
                <Image src={icon} alt="" width={20} height={20} />
                {text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default WindowWrapper(Contact, "contact", "Contact");
