/** Raster export: negative-space S mark; favicon uses navy tile. */
export const brandMarkColors = {
  navy: "#0f2940",
  cyan: "#22d3ee",
  blue: "#2563eb",
};

const MASK_S =
  "M40.74 20.35 A8.2 8.2 0 1 0 33.5 32.40 A8.30 8.30 0 1 1 26.17 44.60";
const D_PATH = "M14 7 H30 A25 25 0 0 1 30 57 H14 Q8 57 8 51 V13 Q8 7 14 7 Z";

function markInnerDefs(id) {
  const g = `ds-grad-${id}`;
  const m = `ds-mask-${id}`;
  return `<defs>
    <linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="8" y1="7" x2="55" y2="57">
      <stop offset="0" stop-color="${brandMarkColors.cyan}"/>
      <stop offset="1" stop-color="${brandMarkColors.blue}"/>
    </linearGradient>
    <mask id="${m}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
      <rect width="64" height="64" fill="#fff"/>
      <path d="${MASK_S}" fill="none" stroke="#000" stroke-width="6.4" stroke-linecap="round"/>
    </mask>
  </defs>
  <path d="${D_PATH}" fill="url(#${g})" mask="url(#${m})"/>`;
}

/** Full 64×64 mark (no tile) — for reference / composites */
export function brandMarkSvg(id = "export") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  ${markInnerDefs(id)}
</svg>`;
}

/** Favicon / app icon: navy rounded tile + scaled mark */
export function brandMarkTileSvg(id = "tile") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="14" fill="${brandMarkColors.navy}"/>
  <g transform="translate(6.4 6.4) scale(0.8)">
    ${markInnerDefs(id)}
  </g>
</svg>`;
}