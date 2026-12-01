import { Poppins } from "next/font/google";
import { brandMarkColors } from "@/lib/brand-monogram";

const poppinsBold = Poppins({
  weight: "700",
  subsets: ["latin"],
  display: "swap",
});

type BrandMarkProps = {
  size?: number;
  className?: string;
};

export function BrandMark({ size = 36, className = "" }: BrandMarkProps) {
  const letterFamily = poppinsBold.style.fontFamily;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={`shrink-0 ${poppinsBold.className} ${className}`}
    >
      <rect width="40" height="40" rx={9} fill={brandMarkColors.navy} />
      <text
        x="10"
        y="28"
        fill={brandMarkColors.cyan}
        fontFamily={letterFamily}
        fontSize="18"
        fontWeight="700"
      >
        D
      </text>
      <text
        x="21"
        y="28"
        fill={brandMarkColors.white}
        fontFamily={letterFamily}
        fontSize="18"
        fontWeight="700"
      >
        S
      </text>
    </svg>
  );
}