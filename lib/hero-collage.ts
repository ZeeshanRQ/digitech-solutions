import type { SiteImage } from "./media";

export type CollageTile = SiteImage & {
  id: string;
  gridClass: string;
  floatDelay: number;
  floatY: number;
  aspect?: "tall" | "wide";
};

/** 4-column balanced grid — inset from edges, room for glass cards top-right */
export const heroCollageTiles: CollageTile[] = [
  {
    id: "boardroom",
    src: "/images/hero/collage/boardroom.webp",
    alt: "Agency director presenting marketing analytics in a premium boardroom",
    creditId: "collage-boardroom",
    width: 480,
    height: 600,
    gridClass: "col-start-1 row-start-1 row-span-4",
    floatDelay: 0,
    floatY: 6,
    aspect: "tall",
  },
  {
    id: "devices",
    src: "/images/hero/collage/devices.webp",
    alt: "Laptop and smartphone showing a fast business website mockup",
    creditId: "collage-devices",
    width: 520,
    height: 340,
    gridClass: "col-start-2 col-span-2 row-start-1 row-span-1",
    floatDelay: 0.35,
    floatY: 5,
    aspect: "wide",
  },
  {
    id: "designer",
    src: "/images/hero/collage/designer.webp",
    alt: "Brand designer reviewing color and typography boards in a studio",
    creditId: "collage-designer-ai",
    width: 440,
    height: 560,
    gridClass: "col-start-4 row-start-1 row-span-2",
    floatDelay: 0.55,
    floatY: 7,
    aspect: "tall",
  },
  {
    id: "developer",
    src: "/images/hero/collage/developer.webp",
    alt: "Software developer working on code at multiple monitors",
    creditId: "collage-developer",
    width: 420,
    height: 520,
    gridClass: "col-start-2 row-start-2 row-span-2",
    floatDelay: 0.9,
    floatY: 6,
    aspect: "tall",
  },
  {
    id: "whiteboard",
    src: "/images/hero/collage/whiteboard.webp",
    alt: "Agency team planning a campaign at a table with sticky notes",
    creditId: "collage-whiteboard",
    width: 560,
    height: 380,
    gridClass: "col-start-4 row-start-3 row-span-2",
    floatDelay: 1.1,
    floatY: 5,
    aspect: "tall",
  },
  {
    id: "handshake",
    src: "/images/hero/collage/handshake.webp",
    alt: "Pakistani business leaders shaking hands after a successful project kickoff",
    creditId: "collage-handshake-ai",
    width: 500,
    height: 320,
    gridClass: "col-start-2 col-span-2 row-start-4 row-span-1",
    floatDelay: 1.3,
    floatY: 4,
    aspect: "wide",
  },
];