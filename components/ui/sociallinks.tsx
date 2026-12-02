import React from "react";
import Image from "next/image";
import { SOCIAL_LINKS } from "@/constants/site";

const SocialLinks = () => {
  return (
    <main className="mt-1 flex space-x-4 sm:justify-center">
      {SOCIAL_LINKS.map((item) => (
        <a
          rel="noopener noreferrer"
          href={item.href}
          key={item.key}
          target="_blank"
          aria-label={item.label}
          className="flex size-9 items-center justify-center rounded-full bg-black ring-1 ring-slate-400 hover:bg-slate-300"
        >
          <Image height={20} width={20} alt={item.label} src={item.icon} />
        </a>
      ))}
    </main>
  );
};

export default SocialLinks;
