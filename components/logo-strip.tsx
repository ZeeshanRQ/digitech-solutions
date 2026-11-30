import { logoStrip } from "@/lib/home-content";

export function LogoStrip() {
  return (
    <section className="overflow-hidden bg-brand-50 py-12">
      <p className="text-center text-xs font-semibold uppercase tracking-widest text-brand-500">
        Trusted by Lahore teams <span className="text-amber-700">(placeholder logos)</span>
      </p>
      <div className="relative mt-8 mask-fade-x">
        <ul className="logo-marquee flex w-max items-center gap-4 px-4">
          {[...logoStrip, ...logoStrip].map((item, i) => (
            <li
              key={`${item.label}-${i}`}
              className={`flex h-14 min-w-[9rem] items-center justify-center rounded-xl border px-6 text-sm font-semibold ${
                "real" in item && item.real
                  ? "border-accent-400/40 bg-white text-brand-800 shadow-sm"
                  : "border-dashed border-amber-300/80 bg-white/60 text-brand-400"
              }`}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}