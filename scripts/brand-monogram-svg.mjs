/** Shared DS monogram SVG for raster export (system bold sans for Sharp/librsvg). */
export const brandMarkColors = {
  navy: "#0f2940",
  cyan: "#22d3ee",
  white: "#ffffff",
};

const FONT =
  "DejaVu Sans, Liberation Sans, Noto Sans, Arial, Helvetica, sans-serif";

export function brandMonogramSvg(cornerRadius = 9) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
  <rect width="40" height="40" rx="${cornerRadius}" fill="${brandMarkColors.navy}"/>
  <text x="9.5" y="28" font-family="${FONT}" font-size="17" font-weight="700" fill="${brandMarkColors.cyan}">D</text>
  <text x="21" y="28" font-family="${FONT}" font-size="17" font-weight="700" fill="${brandMarkColors.white}">S</text>
</svg>`;
}