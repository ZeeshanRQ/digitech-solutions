import type { SiteImage } from "./media";

export type CollageTile = SiteImage & {
  id: string;
  /** Desktop 3-column bento placement */
  gridClass: string;
  floatDelay: number;
  floatY: number;
};

/**
 * Tight 3×3 bento — col 1 tall boardroom; col 2 devices / developer / handshake;
 * col 3 designer (2 rows) + whiteboard. No empty cells.
 */
export const heroCollageTiles: CollageTile[] = [
  {
    id: "boardroom",
    src: "/images/hero/collage/boardroom.webp",
    alt: "Agency director presenting marketing analytics in a premium boardroom",
    creditId: "collage-boardroom",
    width: 480,
    height: 600,
    gridClass: "col-start-1 row-start-1 row-span-3",
    floatDelay: 0,
    floatY: 4,
  },
  {
    id: "devices",
    src: "/images/hero/collage/devices.webp",
    alt: "Laptop and smartphone showing a fast business website mockup",
    creditId: "collage-devices",
    width: 520,
    height: 340,
    gridClass: "col-start-2 row-start-1",
    floatDelay: 0.3,
    floatY: 3,
  },
  {
    id: "developer",
    src: "/images/hero/collage/developer.webp",
    alt: "Software developer working on code at multiple monitors",
    creditId: "collage-developer",
    width: 420,
    height: 520,
    gridClass: "col-start-2 row-start-2",
    floatDelay: 0.55,
    floatY: 3,
  },
  {
    id: "handshake",
    src: "/images/hero/collage/handshake.webp",
    alt: "Pakistani business leaders shaking hands after a successful project kickoff",
    creditId: "collage-handshake-ai",
    width: 500,
    height: 320,
    gridClass: "col-start-2 row-start-3",
    floatDelay: 0.75,
    floatY: 3,
  },
  {
    id: "designer",
    src: "/images/hero/collage/designer.webp",
    alt: "Brand designer reviewing color and typography boards in a studio",
    creditId: "collage-designer-ai",
    width: 440,
    height: 560,
    gridClass: "col-start-3 row-start-1 row-span-2",
    floatDelay: 0.45,
    floatY: 4,
  },
  {
    id: "whiteboard",
    src: "/images/hero/collage/whiteboard.webp",
    alt: "Agency team planning a campaign at a table with sticky notes",
    creditId: "collage-whiteboard",
    width: 560,
    height: 380,
    gridClass: "col-start-3 row-start-3",
    floatDelay: 0.95,
    floatY: 3,
  },
];