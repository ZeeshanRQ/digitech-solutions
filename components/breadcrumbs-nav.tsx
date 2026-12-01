import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function BreadcrumbsNav({ items, className = "" }: { items: BreadcrumbItem[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 text-brand-600 [&_a]:text-accent-600 [&_span]:text-brand-800">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {i > 0 ? <span className="text-brand-400" aria-hidden>/</span> : null}
              {isLast || !item.href ? (
                <span className={isLast ? "font-semibold text-brand-800" : undefined} aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="font-semibold text-accent-600 hover:underline">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}