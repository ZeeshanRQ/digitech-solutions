type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl";
  return (
    <div className={`mb-12 ${alignClass}`}>
      {eyebrow && (
        <p
          className={`mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] ${
            light ? "text-accent-300" : "text-accent-600"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl ${
          light ? "text-white" : "text-brand-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-brand-200" : "text-brand-600"}`}>{description}</p>
      )}
    </div>
  );
}