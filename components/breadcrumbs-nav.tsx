import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function BreadcrumbsNav({
  items,
  variant = "default",
}: {
  items: BreadcrumbItem[];
  variant?: "default" | "onDark";
}) {
  const onDark = variant === "onDark";
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol
        className={`flex flex-wrap items-center gap-1.5 ${onDark ? "text-brand-300" : "text-brand-600"}`}
      >
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {i > 0 ? (
                <span className={onDark ? "text-brand-500" : "text-brand-400"} aria-hidden>
                  /
                </span>
              ) : null}
              {isLast || !item.href ? (
                <span
                  className={
                    isLast
                      ? onDark
                        ? "font-semibold text-white"
                        : "font-semibold text-brand-800"
                      : undefined
                  }
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={
                    onDark
                      ? "-my-1 inline-block py-1 font-semibold text-accent-300 hover:text-accent-200 hover:underline"
                      : "-my-1 inline-block py-1 font-semibold text-accent-600 hover:underline"
                  }
                >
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