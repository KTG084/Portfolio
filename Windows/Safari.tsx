"use client";

import Image from "next/image";
import { MoveRight, ShieldHalf } from "lucide-react";
import WindowControl from "@/components/WindowControl";
import WindowWrapper from "@/HOC/WindowWrapper";
import { posts, profile } from "@/data/portfolio";

const Safari = () => (
  <>
    <div className="window-header">
      <WindowControl target="safari" />
      <p className="address">
        <ShieldHalf size={14} aria-hidden />
        {new URL(profile.siteUrl).host}/blog
      </p>
      <span className="w-14 max-sm:hidden" />
    </div>

    <div className="window-body">
      <div className="blog">
        <h2>My Developer Blog</h2>
        {posts.map(({ image, title, date, link }) => (
          <article key={title}>
            <Image src={image} alt="" width={120} height={120} />
            <div>
              <p>{date}</p>
              <h3>{title}</h3>
              <a href={link} target="_blank" rel="noopener noreferrer">
                See the code on GitHub <MoveRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </>
);

export default WindowWrapper(Safari, "safari", "Blog");
