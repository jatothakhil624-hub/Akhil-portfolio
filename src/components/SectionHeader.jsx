export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#FFD400]">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-pink-100/75 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
