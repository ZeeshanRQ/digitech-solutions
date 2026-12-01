type HeroCheckListProps = {
  items: string[];
};

export function HeroCheckList({ items }: HeroCheckListProps) {
  return (
    <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-brand-700">
          <span
            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-500/15 text-[10px] font-bold text-accent-700 ring-1 ring-accent-400/30"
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