import { staticImages } from "@/lib/staticImages";
import type { TimelineEvent } from "@/types";

/** Chronological studio milestones rendered in the About timeline. */
export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 1,
    date: "2022",
    title: "Founding of Studio Daivikah",
    description:
      "Studio Daivikah is the vision of a passionate architect driven by the belief that great design goes beyond beauty - it must serve,inspire.",
    type: "milestone",
    image: staticImages.abtPic2.src,
    blurDataURL: staticImages.abtPic2.blurDataURL,
  },
  {
    id: 2,
    date: "2025",
    title: "First Major Project",
    description:
      "Welcome to a New Chapter in Living — Our First Residential Project in Madhavaram We are proud to introduce our very first residential venture in Madhavaram — a thoughtfully crafted community where comfort, connectivity, and contemporary design come together seamlessly. This milestone project marks the beginning of a vision to redefine urban living in one of Chennai’s most rapidly growing neighborhoods. Set amidst the calm yet well-connected streets of Madhavaram, the project offers the perfect balance of peaceful residential charm and urban accessibility. Every home is designed to reflect our core values — functionality, elegance, and enduring quality — while catering to the evolving lifestyles of modern families.",
    type: "completion",
    image: staticImages.abtPic3.src,
    blurDataURL: staticImages.abtPic3.blurDataURL,
  },
  {
    id: 3,
    date: "2025",
    title: "Expanding to Commercial Design",
    description:
      "Studio Daivikah expanded its services into commercial design,taking an office building and retail spaces.",
    type: "milestone",
    image: staticImages.abtPic4.src,
    blurDataURL: staticImages.abtPic4.blurDataURL,
  },
];
