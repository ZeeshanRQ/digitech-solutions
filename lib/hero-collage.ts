import type { SiteImage } from "./media";

export type CollageTile = SiteImage & {
  id: string;
  /** lg:grid placement */
  gridClass: string;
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
    gridClass: "lg:col-span-3 lg:col-start-1 lg:row-span-4 lg:row-start-2",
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
    gridClass: "lg:col-span-4 lg:col-start-4 lg:row-span-2 lg:row-start-1",
    floatDelay: 0.4,
    floatY: 8,
  },
  {
    id: "designer",
    src: "/images/hero/collage/designer.webp",
    alt: "Brand designer reviewing color and typography boards in a studio",
    creditId: "collage-designer-ai",
    width: 440,
    height: 560,
    gridClass: "lg:col-span-2 lg:col-start-8 lg:row-span-3 lg:row-start-1",
    floatDelay: 0.6,
    floatY: 11,
  },
  {
    id: "whiteboard",
    src: "/images/hero/collage/whiteboard.webp",
    alt: "Agency team planning a campaign at a table with sticky notes",
    creditId: "collage-whiteboard",
    width: 560,
    height: 380,
    gridClass: "lg:col-span-4 lg:col-start-3 lg:row-span-2 lg:row-start-4",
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
    gridClass: "lg:col-span-2 lg:col-start-7 lg:row-span-3 lg:row-start-3",
    floatDelay: 1.1,
    floatY: 9,
  },
  {
    id: "handshake",
    src: "/images/hero/collage/handshake.webp",
    alt: "Pakistani business leaders shaking hands after a successful project kickoff",
    creditId: "collage-handshake-ai",
    width: 500,
    height: 320,
    gridClass: "lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-4",
    floatDelay: 1.4,
    floatY: 7,
  },
];