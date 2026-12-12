import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  /** Footer / dark backgrounds */
  variant?: "default" | "onDark";
};

/** Cropped wordmark from assets/brand/logo-transparent.png (see scripts/generate-brand-icons.mjs). */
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
        sizes="180px"
        className="h-14 w-auto sm:h-16"
        style={{ width: "auto" }}
      />
    </Link>
  );
}
