"use client";

import Footer from "@/components/footer/footer";
import MainFooter from "@/components/footer/mainfooter";
import Navbar from "@/components/nav/navbar";
import Team from "@/components/services/Team";
import Image from "next/image";
import React, { useState } from "react";
import { staticImages } from "@/lib/staticImages";
import {
  ADDITIONAL_SERVICES,
  DESIGN_SERVICES,
  PRIMARY_SERVICES,
} from "@/constants/services";
import type { ServiceItem as Service } from "@/types";

const ServicesContent: React.FC = () => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>(
    {}
  );

  const toggleExpansion = (itemId: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const services = PRIMARY_SERVICES;
  const additionalServices = ADDITIONAL_SERVICES;
  const designServices = DESIGN_SERVICES;

  type ServiceItemProps = {
    service: Service;
    className?: string;
  };

  const ServiceItem: React.FC<ServiceItemProps> = ({
    service,
    className = "",
  }) => {
    const isExpanded = expandedItems[service.id];

    return (
      <div className={`w-full ${className}`}>
        <div
          className="flex-between w-full cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200"
          onClick={() => toggleExpansion(service.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              toggleExpansion(service.id);
            }
          }}
        >
          <p className="text-black text-[16px] sm:text-[24px] font-medium">{service.title}</p>
          <Image
            src={isExpanded ? "/icons/minus.svg" : "/icons/plus.svg"}
            height={20}
            width={20}
            alt={isExpanded ? "minus" : "plus"}
            className="transition-all duration-300 ease-in-out"
          />
        </div>
        <div
          className={`overflow-hidden transition-all duration-700 ease-in-out ${
            isExpanded ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div
            className={`pt-4 pb-2 transition-all duration-300 ease-in-out ${
              isExpanded ? "translate-y-0" : "-translate-y-2"
            }`}
          >
            <p className="text-[16px] leading-6 font-normal text-gray-700">
              {service.content}
            </p>
          </div>
        </div>
        <div className="w-full h-px border border-gray-300/50 mt-4" />
      </div>
    );
  };

  return (
    <section className="w-full pt-20 flex-center flex-col">
      <Navbar />
      <div className="relative w-full h-[250px] sm:h-[420px] md:h-[500px] border-b border-b-black overflow-hidden">
        <Image
          src={staticImages.serMain.src}
          placeholder="blur"
          blurDataURL={staticImages.serMain.blurDataURL}
          alt="Services Hero"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="max-w-[1200px] w-full px-5 sm:px-10 py-10 sm:py-14 flex items-start justify-center flex-col">
        {/* Header Section */}
        <div className="flex flex-col items-start w-full justify-center gap-y-5">
          <div className="flex-between gap-2 w-full">
            <p className="text-[12px] sm:text-[16px] font-normal text-black">
              Design. Build. Inspire
            </p>
            <p className="text-[12px] sm:text-[16px] font-normal text-black">
              Shaping the Future Today
            </p>
          </div>

          <div className="flex-center w-full">
            <h1 className="text-center text-black font-extrabold text-[38px] sm:text-[54px] md:text-[68px] lg:text-[80px]">
              SERVICES
            </h1>
          </div>

          <div className="flex-center max-w-[700px] w-full mx-auto">
            <p className="text-[18px] sm:text-[24px] text-black font-normal leading-7 text-center sm:text-left">
              Delivering architectural services with innovation, precision, and
              creativity to design spaces that inspire, function seamlessly, and
              stand the test of time.
            </p>
          </div>
        </div>

        {/* First Services Section */}
        <div className="flex items-start sm:items-center justify-between sm:flex-row flex-col max-w-[1000px] w-full py-10 sm:py-16 gap-8 mx-auto">
          <div className="flex flex-col items-start max-w-[500px] w-full">
            <div className="relative h-[220px] sm:h-[260px] w-full rounded-lg overflow-hidden">
              <Image
                src={staticImages.serPic1.src}
                placeholder="blur"
                blurDataURL={staticImages.serPic1.blurDataURL}
                alt="Studio Daivikah Services"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
              />
            </div>
            <p className="text-[20px] sm:text-[24px] leading-8 mt-6 font-medium text-black">
              Studio Daivikah: Our practice is rooted in thoughtful design,
              meticulous planning, and an unwavering focus on our clients&apos;
              vision
            </p>
            <div className="border border-gray-400/50 w-full h-px mt-3" />
            <p className="text-[16px] sm:text-[18px] leading-6 mt-6 font-normal text-gray-700">
              Welcome to Studio Daivikah —where innovation meets functionality.
              Our expert services include design, planning, and project
              management, crafting exceptional spaces that inspire, endure, and
              elevate your vision into reality.
            </p>
          </div>

          <div className="flex flex-col items-start max-w-[400px] w-full gap-y-4">
            {services.map((service) => (
              <ServiceItem key={service.id} service={service} />
            ))}
          </div>
        </div>

        {/* Second Services Section */}
        <div className="flex items-start sm:items-center justify-between sm:flex-row flex-col max-w-[1000px] w-full py-10 sm:py-16 gap-8 mx-auto">
          <div className="flex flex-col items-start max-w-[500px] w-full">
            <div className="relative h-[250px] sm:h-[400px] w-full rounded-lg overflow-hidden">
              <Image
                src={staticImages.serPic2.src}
                placeholder="blur"
                blurDataURL={staticImages.serPic2.blurDataURL}
                alt="Additional Services"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col items-start max-w-[400px] w-full gap-y-4">
            {additionalServices.map((service) => (
              <ServiceItem key={service.id} service={service} />
            ))}
          </div>
        </div>

        {/* Third Services Section */}
        <div className="flex items-start sm:items-center justify-between sm:flex-row flex-col max-w-[1000px] w-full py-10 sm:py-16 gap-8 mx-auto">
          <div className="flex flex-col items-start max-w-[400px] w-full gap-y-4">
            <p className="text-black font-medium text-[22px] sm:text-[26px] mb-4">
              Innovative Spaces. Timeless Designs.
            </p>
            {designServices.map((service) => (
              <ServiceItem key={service.id} service={service} />
            ))}
          </div>

          <div className="flex flex-col items-start max-w-[500px] w-full">
            <div className="relative h-[250px] sm:h-[400px] w-full rounded-lg overflow-hidden">
              <Image
                src={staticImages.serPic3.src}
                placeholder="blur"
                blurDataURL={staticImages.serPic3.blurDataURL}
                alt="Design Excellence"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="flex flex-col items-start w-full justify-center gap-y-5">
          <div className="flex-between w-full">
            <p className="text-[16px] font-normal text-black">
              Where Vision Meets Reality
            </p>
            <p className="text-[16px] font-normal text-black">
              Crafting Future Landmarks
            </p>
          </div>

          <Team />

          <div className="flex-center max-w-[700px] w-full">
            <p className="text-[24px] text-black font-normal leading-7">
              Studio Daivaikah welcomes you! Together, we build extraordinary
              spaces through imagination, precision, and a shared love for
              design.
            </p>
          </div>
        </div>
      </div>

      <MainFooter />
      <Footer />
    </section>
  );
};

export default ServicesContent;
