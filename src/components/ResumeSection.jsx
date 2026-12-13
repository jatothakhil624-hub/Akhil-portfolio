import { Award, BookOpen, Building2, Calendar, Download, GraduationCap, Printer, Rocket } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

const TREE_ICONS = [Rocket, GraduationCap, BookOpen, Award];

const TAG_STYLES = {
  violet: "border-violet-400/35 bg-violet-500/15 text-violet-200",
  emerald: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
  rose: "border-pink-400/35 bg-pink-500/15 text-pink-200",
};

export default function ResumeSection({ onDownloadResume }) {
  const { education } = PORTFOLIO_DATA.resume;

  return (
    <section
      id="resume"
      className="studio-section-glow relative border-t border-pink-500/15 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        {/* Centered Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-2.5">
            <GraduationCap className="h-7 w-7 text-[#FFD400]" />
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Education Journey
            </h2>
          </div>
          <div className="mx-auto mt-3 h-[3px] w-28 rounded-full bg-gradient-to-r from-[#d90b91] to-[#FFD400]" />
          <p className="mx-auto mt-4 max-w-xl text-sm text-pink-100/75">
            Academic milestones and foundational computer science training powering my full-stack engineering path.
          </p>
        </div>

        {/* Center-Stem Vertical Timeline Tree */}
        <div className="relative mt-14">
          <div
            className="absolute bottom-4 left-5 top-4 w-[2px] bg-gradient-to-b from-[#FFD400] via-[#d90b91] to-pink-500/20 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-10 md:space-y-12">
            {education.map((edu, index) => {
              const Icon = TREE_ICONS[index % TREE_ICONS.length];
              // Start first card on the left just like the reference screenshot, then alternate
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={edu.degree}
                  className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-12"
                >
                  {/* Center Tree Node */}
                  <div className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#FFD400] bg-[#1a0519] text-[#FFD400] shadow-[0_0_20px_rgba(217,11,145,0.5)] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Left Slot */}
                  <div
                    className={`pl-12 sm:pl-14 md:pl-0 ${
                      isLeft ? "md:pr-6" : "hidden md:block"
                    }`}
                  >
                    {isLeft && <EducationCard edu={edu} />}
                  </div>

                  {/* Right Slot */}
                  <div
                    className={`pl-12 sm:pl-14 md:pl-0 ${
                      isLeft ? "hidden md:block" : "md:pl-6"
                    }`}
                  >
                    {!isLeft && <EducationCard edu={edu} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Résumé Actions Bar */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3.5 print:hidden">
          <button
            type="button"
            onClick={onDownloadResume}
            className="studio-glass-pill inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-2.5 text-xs font-semibold text-white sm:text-sm"
          >
            <Download className="h-4 w-4 text-[#FFD400]" />
            Download Résumé
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-semibold text-white/90 transition hover:border-[#FFD400]/50 hover:text-[#FFD400] sm:text-sm"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>
      </div>
    </section>
  );
}

function EducationCard({ edu }) {
  return (
    <article className="studio-card relative rounded-2xl p-6">
      {/* Top Row: Period & Institution Icon */}
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-pink-400/25 bg-pink-500/10 text-[#FFD400]">
          <Building2 className="h-4 w-4" />
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-pink-200/85">
          <Calendar className="h-3.5 w-3.5 text-[#FFD400]" />
          {edu.period}
        </span>
      </div>

      {/* Institution & Degree */}
      <h3 className="mt-4 font-display text-lg font-extrabold leading-snug text-white sm:text-xl">
        {edu.institution}
      </h3>
      <p className="mt-1 text-sm font-bold text-[#FFD400]">
        {edu.degree}
      </p>

      {/* Description */}
      <p className="mt-3 text-xs leading-relaxed text-pink-100/80 sm:text-sm">
        {edu.details}
      </p>

      {/* Colored Pill Tags matching reference */}
      {edu.tags && edu.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {edu.tags.map((tag) => (
            <span
              key={tag.label}
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
                TAG_STYLES[tag.tone] || TAG_STYLES.violet
              }`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
