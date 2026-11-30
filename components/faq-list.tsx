import type { ServiceFAQ } from "@/lib/types";
import { GlassCard } from "./glass-card";

type FaqListProps = {
  items: ServiceFAQ[];
};

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <GlassCard key={item.question} hover={false} className="overflow-hidden !bg-white/90 p-0">
          <details className="group p-5 sm:p-6">
            <summary className="cursor-pointer list-none flex justify-between gap-4 font-display font-semibold text-brand-900 marker:content-none">
              {item.question}
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-500/15 text-accent-600 group-open:rotate-45 transition-transform text-lg leading-none"
                aria-hidden
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-brand-600 leading-relaxed pr-10 border-t border-brand-100 pt-3">{item.answer}</p>
          </details>
        </GlassCard>
      ))}
    </div>
  );
}