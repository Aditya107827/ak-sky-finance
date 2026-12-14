
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  const centered = align === "center";

  return (
    <div
      className={`max-w-2xl ${
        centered ? "mx-auto text-center" : "text-left"
      }`}
    >
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700 sm:text-sm">
          {eyebrow}
        </p>
      )}

      <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#102b4e] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
          {description}
        </p>
      )}
    </div>
  );
}
