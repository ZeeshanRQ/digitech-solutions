import type { ServiceFAQ } from "@/lib/types";

type FaqListProps = {
  items: ServiceFAQ[];
};

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="divide-y divide-brand-100 border border-brand-100 rounded-xl bg-white">
      {items.map((item) => (
        <details key={item.question} className="group p-5 sm:p-6">
          <summary className="cursor-pointer list-none flex justify-between gap-4 font-semibold text-brand-900 marker:content-none">
            {item.question}
            <span className="text-accent-500 group-open:rotate-45 transition-transform text-xl leading-none" aria-hidden>
              +
            </span>
          </summary>
          <p className="mt-3 text-brand-600 leading-relaxed pr-8">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}