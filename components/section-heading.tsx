type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl";
  return (
    <div className={`mb-10 ${alignClass}`}>
      {eyebrow && (
        <p className="text-accent-600 font-semibold text-sm uppercase tracking-wider mb-2">{eyebrow}</p>
      )}
      <h2 className="text-2xl sm:text-3xl font-bold text-brand-900 tracking-tight text-balance">{title}</h2>
      {description && <p className="mt-3 text-brand-600 text-lg leading-relaxed">{description}</p>}
    </div>
  );
}