import Link from "next/link";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 group ${className}`} aria-label="Digitech Solutions home">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        className="shrink-0"
      >
        <rect width="36" height="36" rx="8" className="fill-brand-900" />
        <path
          d="M10 24V12h6.2c3.3 0 5.4 1.7 5.4 4.2 0 1.4-.6 2.5-1.7 3.1 1.5.6 2.4 2 2.4 3.9 0 2.7-2.1 4.4-5.6 4.4H10zm4.2-7.6h1.8c1.1 0 1.7-.5 1.7-1.3 0-.8-.6-1.2-1.7-1.2h-1.8v2.5zm0 5.8h2.1c1.2 0 1.9-.5 1.9-1.4 0-.9-.7-1.4-2-1.4h-2v2.8z"
          className="fill-accent-400"
        />
        <path
          d="M22.5 24l-1.6-3.2h-3.5l-1.6 3.2h-2.3L20 12h2.4l5.1 12h-2.5zm-3.3-5.1h2.5l-1.2-2.5-1.3 2.5z"
          className="fill-white"
        />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className="font-semibold text-brand-900 text-sm sm:text-base tracking-tight group-hover:text-brand-700 transition-colors">
          Digitech
        </span>
        <span className="text-[10px] sm:text-xs text-brand-600 font-medium uppercase tracking-widest">
          Solutions
        </span>
      </span>
    </Link>
  );
}