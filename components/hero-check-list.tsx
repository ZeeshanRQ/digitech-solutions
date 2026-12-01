type HeroCheckListProps = {
  items: string[];
  variant?: "light" | "dark";
  className?: string;
};

export function HeroCheckList({ items, variant = "light", className = "" }: HeroCheckListProps) {
  const onDark = variant === "dark";
  return (
    <ul className={`mt-6 grid gap-2 text-sm sm:grid-cols-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-2 ${onDark ? "text-brand-100" : "text-brand-700"}`}>
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
              onDark
                ? "bg-accent-400/20 text-accent-200 ring-1 ring-accent-300/40"
                : "bg-accent-500/15 text-accent-700 ring-1 ring-accent-400/30"
            }`}
            aria-hidden
          >
            ✓
          </span>
          <span className="leading-snug">{item}</span>
        </li>
      ))}
    </ul>
  );
}