import Link from "next/link";
import { whatsappUrl } from "@/lib/site-config";

type CtaButtonProps = {
  variant?: "primary" | "secondary" | "whatsapp";
  href?: string;
  className?: string;
  children?: React.ReactNode;
};

export function CtaButton({
  variant = "primary",
  href,
  className = "",
  children = "Get a free quote",
}: CtaButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  const variants = {
    primary: `${base} bg-accent-500 text-brand-950 hover:bg-accent-400 focus-visible:outline-accent-500`,
    secondary: `${base} border border-brand-200 bg-white text-brand-800 hover:bg-brand-50 focus-visible:outline-brand-500`,
    whatsapp: `${base} bg-[#25D366] text-white hover:bg-[#1fb855] focus-visible:outline-[#25D366]`,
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