import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  /** Footer / dark backgrounds */
  variant?: "default" | "onDark";
};

/** Full lockup from assets/brand/logo-transparent.png (1051×639), shadow cropped off. */
const LOGO = { width: 877, height: 434 };

export function Logo({ className = "", variant = "default" }: LogoProps) {
  const onDark = variant === "onDark";
  return (
    <Link href="/" className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src={onDark ? "/images/brand/logo-on-dark.webp" : "/images/brand/logo.webp"}
        alt="Digitech Solutions"
        width={LOGO.width}
        height={LOGO.height}
        preload={!onDark}
        sizes="(max-width: 1023px) 160px, 210px"
        className="h-[72px] w-auto lg:h-[100px]"
        style={{ width: "auto" }}
      />
    </Link>
  );
}
