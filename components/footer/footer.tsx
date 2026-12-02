import Image from "next/image";
import React from "react";
import { SITE_CONFIG } from "@/constants/site";

const Footer = () => {
  return (
    <main className="w-full bottom-0 flex-center px-2 border-t border-t-gray-300/50 gap-1 sm:gap-3 bg-white h-12 py-8">
      <Image
        height={12}
        width={12}
        alt="copyright"
        src={"/icons/copyright.svg"}
      />
      <p className="font-noraml text-center text-wrap text-[10px] sm:text-[12px] tracking-[3px] text-black">
        {SITE_CONFIG.copyright}
      </p>
    </main>
  );
};

export default Footer;
