import Link from "next/link";
import { whatsappUrl } from "@/lib/site-config";

type CtaButtonProps = {
  variant?: "primary" | "secondary" | "whatsapp";
  size?: "default" | "compact";
  href?: string;
  className?: string;
  children?: React.ReactNode;
};

export function CtaButton({
  variant = "primary",
  size = "default",
  href,
  className = "",
  children = "Get a free quote",
}: CtaButtonProps) {
  const compact = size === "compact";
  const base = compact
    ? "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold tracking-tight transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    : "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-bold tracking-tight transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] hover:scale-[1.02]";

  const variants = {
    primary: `${base} bg-gradient-to-r from-accent-400 to-accent-500 text-brand-950 hover:from-accent-300 hover:to-accent-400 focus-visible:outline-accent-500`,
    secondary: `${base} border border-brand-200/80 bg-white/90 text-brand-800 hover:bg-brand-50 focus-visible:outline-brand-500 backdrop-blur-sm`,
    whatsapp: `${base} bg-[#25D366] text-[#0b3d2e] hover:bg-[#1fb855] focus-visible:outline-[#25D366] shadow-lg shadow-[#25D366]/25`,
  };

  const target = href ?? whatsappUrl();

  if (target.startsWith("http")) {
    return (
      <a href={target} target="_blank" rel="noopener noreferrer" className={`${variants[variant]} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <Link href={target} className={`${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}