import Link from "next/link";
import React from "react";
import Image from "next/image";
import {
  FOOTER_ADDRESS_LINES,
  FOOTER_PAGE_LINKS,
  FOOTER_PROJECT_LINKS,
  FOOTER_SOCIAL_TEXT_LINKS,
  SITE_CONFIG,
} from "@/constants/site";

const MainFooter = () => {
  return (
    <section className="flex items-center flex-col gap-3 bg-black w-full py-14 sm:py-20">
      <div className="max-w-[1100px] w-full bg-black flex flex-col gap-8 items-center px-5 sm:px-10">
        <div className="flex items-start flex-col sm:flex-row justify-start sm:items-center sm:justify-between w-full gap-4">
          <Image src={SITE_CONFIG.images.localLogo} height={70} width={70} alt="logo"/>
          <div className="flex flex-wrap items-center justify-start sm:justify-end gap-4 sm:gap-6 md:gap-8">
            {FOOTER_SOCIAL_TEXT_LINKS.map((items) => (
              <a
                href={items.href}
                key={items.id}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] sm:text-[16px] text-gray-300 hover:text-white font-normal transition-colors"
              >
                {items.label}
              </a>
            ))}
          </div>
        </div>
        <div className="w-full border border-gray-400/30 h-px" />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {/* Contact Section */}
          <div className="flex flex-col items-start gap-y-4">
            <p className="font-semibold text-white text-[16px] mb-2">
              CONTACT US
            </p>
            <div className="flex flex-col items-start gap-y-1">
              <p className="font-medium text-white text-[14px]">Address</p>
              {FOOTER_ADDRESS_LINES.map((item) => (
                <p
                  key={item.id}
                  className="text-gray-400 font-normal text-[14px]"
                >
                  {item.label}
                </p>
              ))}
            </div>
            <div className="flex flex-col items-start gap-y-1 mt-2">
              <p className="font-medium text-white text-[14px]">Mail Us</p>
              <p className="font-normal text-gray-400 text-[14px]">
                {SITE_CONFIG.contact.email}
              </p>
            </div>
            <div className="flex flex-col items-start gap-y-1 mt-2">
              <p className="font-medium text-white text-[14px]">Call Us</p>
              <p className="font-normal text-gray-400 text-[14px]">
                {SITE_CONFIG.contact.phoneDisplay}
              </p>
            </div>
          </div>

          {/* Projects Section */}
          <div className="flex flex-col items-start gap-y-4">
            <p className="font-semibold text-white text-[16px] mb-2">
              OUR PROJECTS
            </p>
            <div className="flex flex-col items-start gap-y-2">
              {FOOTER_PROJECT_LINKS.map((item) => (
                <Link
                  href={item.href}
                  key={item.id}
                  className="text-gray-400 font-normal text-[14px] hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Links Section */}
          <div className="flex flex-col items-start gap-y-4">
            <p className="font-semibold text-white text-[16px] mb-2">LINKS</p>
            <div className="flex flex-col items-start gap-y-2">
              {FOOTER_PAGE_LINKS.map((item) => (
                <Link
                  href={item.href}
                  key={item.id}
                  className="text-gray-400 font-normal text-[14px] hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Mission & Vision Section */}
          <div className="flex flex-col items-start gap-y-4">
            <p className="font-semibold text-white text-[16px] mb-2">
              MISSION & VISION
            </p>
            <div className="flex flex-col items-start gap-y-1">
              <p className="font-medium text-white text-[14px]">MISSION</p>
              <p className="font-normal text-gray-400 text-[14px]">
                {SITE_CONFIG.mission}
              </p>
            </div>
            <div className="flex flex-col items-start gap-y-1 mt-2">
              <p className="font-medium text-white text-[14px]">VISION</p>
              <p className="font-normal text-gray-400 text-[14px]">
                {SITE_CONFIG.vision}
              </p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="w-full mt-4">
          <div className="w-full h-[220px] sm:h-[260px] rounded-lg overflow-hidden border border-gray-800">
            <iframe
              src={SITE_CONFIG.address.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: "grayscale(100%) invert(92%) contrast(83%)",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Studio Davikah Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainFooter;
