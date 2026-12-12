import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  /** Footer / dark backgrounds */
  variant?: "default" | "onDark";
};

/** Header/footer lockup without the tagline. Native crop is 873×434, above 2× display size. */
const LOGO = { width: 873, height: 434 };

export function Logo({ className = "", variant = "default" }: LogoProps) {
  const onDark = variant === "onDark";
  return (
    <Link href="/" className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src={onDark ? "/images/brand/logo-header-on-dark.webp" : "/images/brand/logo-header.webp"}
        alt="Digitech Solutions"
        width={LOGO.width}
        height={LOGO.height}
        preload={!onDark}
        sizes="(max-width: 639px) 140px, 190px"
        className="h-16 w-auto sm:h-[86px]"
        style={{ width: "auto" }}
      />
    </Link>
  );
}
