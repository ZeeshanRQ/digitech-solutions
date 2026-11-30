import type { SiteImage } from "./media";

export type CollageTile = SiteImage & {
  id: string;
  /** Tailwind positioning for desktop absolute layout */
  desktopClass: string;
  floatDelay: number;
  floatY: number;
};

export const heroCollageTiles: CollageTile[] = [
  {
    id: "boardroom",
    src: "/images/hero/collage/boardroom.webp",
    alt: "Agency director presenting marketing analytics in a premium boardroom",
    creditId: "collage-boardroom",
    width: 480,
    height: 600,
    desktopClass: "lg:left-[2%] lg:top-[18%] lg:w-[26%] lg:z-20",
    floatDelay: 0,
    floatY: 10,
  },
  {
    id: "devices",
    src: "/images/hero/collage/devices.webp",
    alt: "Laptop and smartphone showing a fast business website mockup",
    creditId: "collage-devices",
    width: 520,
    height: 340,
    desktopClass: "lg:left-[30%] lg:top-[4%] lg:w-[32%] lg:z-10",
    floatDelay: 0.4,
    floatY: 8,
  },
  {
    id: "whiteboard",
    src: "/images/hero/collage/whiteboard.webp",
    alt: "Agency team planning a campaign at a table with sticky notes",
    creditId: "collage-whiteboard",
    width: 560,
    height: 380,
    desktopClass: "lg:left-[8%] lg:bottom-[6%] lg:w-[34%] lg:z-30",
    floatDelay: 0.8,
    floatY: 12,
  },
  {
    id: "developer",
    src: "/images/hero/collage/developer.webp",
    alt: "Software developer working on code at multiple monitors",
    creditId: "collage-developer",
    width: 420,
    height: 520,
    desktopClass: "lg:right-[24%] lg:top-[28%] lg:w-[22%] lg:z-20",
    floatDelay: 1.1,
    floatY: 9,
  },
  {
    id: "designer",
    src: "/images/hero/collage/designer.webp",
    alt: "Brand designer reviewing color and typography boards in a studio",
    creditId: "collage-designer-ai",
    width: 440,
    height: 560,
    desktopClass: "lg:right-[38%] lg:top-[2%] lg:w-[20%] lg:z-10",
    floatDelay: 0.6,
    floatY: 11,
  },
  {
    id: "handshake",
    src: "/images/hero/collage/handshake.webp",
    alt: "Pakistani business leaders shaking hands after a successful project kickoff",
    creditId: "collage-handshake-ai",
    width: 500,
    height: 320,
    desktopClass: "lg:right-[2%] lg:bottom-[8%] lg:w-[28%] lg:z-20",
    floatDelay: 1.4,
    floatY: 7,
  },
];