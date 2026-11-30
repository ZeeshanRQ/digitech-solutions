import Image from "next/image";
import type { ReactNode } from "react";

type BrowserWindowMockupProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
};

/** Simple browser chrome frame for live site screenshots */
export function BrowserWindowMockup({
  src,
  alt,
  width,
  height,
  priority,
  className = "",
}: BrowserWindowMockupProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-brand-200/80 bg-white shadow-2xl shadow-brand-900/15 ring-1 ring-brand-100 ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-brand-100 bg-brand-50/90 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" aria-hidden />
        <span className="ml-2 flex-1 truncate rounded-md border border-brand-100 bg-white px-2 py-0.5 text-[10px] text-brand-500 sm:text-xs">
          taaqsols.com
        </span>
      </div>
      <div className="relative aspect-[16/10] w-full bg-brand-100">
        <Image src={src} alt={alt} width={width} height={height} priority={priority} className="h-full w-full object-cover object-top" />
      </div>
    </div>
  );
}

export function BrowserWindowMockupSlot({ children, url = "example.com" }: { children: ReactNode; url?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-brand-200/80 bg-white shadow-2xl shadow-brand-900/15 ring-1 ring-brand-100">
      <div className="flex items-center gap-2 border-b border-brand-100 bg-brand-50/90 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" aria-hidden />
        <span className="ml-2 flex-1 truncate rounded-md border border-brand-100 bg-white px-2 py-0.5 text-[10px] text-brand-500 sm:text-xs">
          {url}
        </span>
      </div>
      <div className="relative w-full">{children}</div>
    </div>
  );
}