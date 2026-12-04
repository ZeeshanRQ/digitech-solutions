import Image from "next/image";
import { testimonialInitials } from "@/lib/testimonials";

type TestimonialAvatarProps = {
  name: string;
  photo?: string;
  size?: "sm" | "md";
  className?: string;
};

const sizeMap = {
  /** Carousel cards — keep photos at native-on-screen ~48px to limit upscale blur */
  sm: { box: "h-12 w-12", px: 48, text: "text-sm" },
  /** Hero glass card — ~48px face crop */
  md: { box: "h-12 w-12", px: 48, text: "text-[10px]" },
} as const;

/** Round avatar with teal ring; falls back to gradient initials. */
export function TestimonialAvatar({ name, photo, size = "sm", className = "" }: TestimonialAvatarProps) {
  const initials = testimonialInitials(name);
  const dim = sizeMap[size];
  const ring =
    "ring-2 ring-accent-500 ring-offset-2 ring-offset-white shadow-md shadow-accent-600/20";

  if (photo) {
    return (
      <span
        className={`relative ${dim.box} shrink-0 overflow-hidden rounded-full bg-brand-100 ${ring} ${className}`}
      >
        <Image
          src={photo}
          alt={name}
          width={dim.px}
          height={dim.px}
          sizes={`${dim.px}px`}
          quality={90}
          unoptimized
          className="h-full w-full object-cover"
        />
      </span>
    );
  }

  return (
    <span
      className={`flex ${dim.box} shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-accent-700 ${dim.text} font-bold text-white ${ring} ${className}`}
      aria-hidden
    >
      {initials}
    </span>
  );
}