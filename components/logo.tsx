import Link from "next/link";
import { BrandMark } from "./brand-mark";

type LogoProps = {
  className?: string;
  /** Footer / dark backgrounds */
  variant?: "default" | "onDark";
};

export function Logo({ className = "", variant = "default" }: LogoProps) {
  const onDark = variant === "onDark";
  return (
    <Link href="/" className={`flex items-center gap-2.5 group ${className}`} aria-label="Digitech Solutions home">
      <BrandMark size={36} />
      <span className="flex flex-col leading-tight">
        <span
          className={`font-semibold text-sm sm:text-base tracking-tight transition-colors ${
            onDark ? "text-white group-hover:text-brand-100" : "text-brand-900 group-hover:text-brand-700"
          }`}
        >
          Digitech
        </span>
        <span
          className={`text-[10px] sm:text-xs font-medium uppercase tracking-widest ${
            onDark ? "text-brand-300" : "text-brand-600"
          }`}
        >
          Solutions
        </span>
      </span>
    </Link>
  );
}