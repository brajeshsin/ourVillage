export function SectionHeading({ number, eyebrow, title, subtitle, light = false }) {
  return (
    <div className="mb-12 max-w-2xl">
      <span className={`text-[10px] font-bold uppercase tracking-[3px] ${light ? "text-[#efc66e]" : "text-[#a57928]"}`}>
        {number} — {eyebrow}
      </span>
      <h2 className={`mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl md:text-5xl ${light ? "text-white" : "text-forest-dark"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-sm leading-7 ${light ? "text-white/65" : "text-[#66736a]"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
