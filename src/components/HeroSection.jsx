import { ChevronRight, Code2, Download, FileText, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import SocialIcons from "./SocialIcons";

export default function HeroSection({ onDownloadResume }) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#240522] via-[#2b0528] to-[#120412]"
    >
      {/* Desktop Full-Bleed Studio Photo (md+) */}
      <img
        src="/hero-studio.jpg"
        alt="Jatoth Akhil in magenta studio with laptop and desk"
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-[70%_center] md:block lg:object-center"
      />

      {/* Desktop Gradient Scrim (md+) */}
      <div className="hero-vignette pointer-events-none absolute inset-0 hidden md:block" />

      {/* Mobile Dedicated Top Studio Portrait (< md) so text never covers face/shirt */}
      <div className="relative h-72 w-full overflow-hidden pt-16 sm:h-80 md:hidden">
        <img
          src="/hero-studio.jpg"
          alt="Jatoth Akhil in magenta studio"
          className="h-full w-full object-cover object-[72%_14%]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#150415]/60 via-transparent to-[#240522]" />
      </div>

      {/* Desktop Spacer for fixed navbar */}
      <div className="hidden h-24 md:block" />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto -mt-8 flex w-full max-w-7xl flex-1 items-center px-5 pb-8 pt-2 sm:px-10 md:mt-0 md:py-10 lg:px-14">
        <div className="w-full max-w-2xl">
          {/* Greeting */}
          <p className="mb-1.5 text-[11px] font-semibold tracking-[0.28em] text-[#FFD400] sm:mb-2 sm:text-sm">
            {profile.greeting}
          </p>

          {/* Hero Name matching mockup stacked bold italic */}
          <h1 className="font-display font-black italic uppercase tracking-tight leading-[0.9]">
            <span className="block text-[2.7rem] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] sm:text-[4.2rem] lg:text-[5.5rem]">
              {profile.firstName}
            </span>
            <span className="block text-[2.7rem] text-[#FFD400] drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] sm:text-[4.2rem] lg:text-[5.5rem]">
              {profile.lastName}
            </span>
          </h1>

          {/* Role Title */}
          <h2 className="mt-3.5 font-display text-lg font-bold tracking-tight text-white sm:mt-4 sm:text-2xl md:text-[1.75rem]">
            {profile.title}
          </h2>

          {/* Mobile Role Pills (< md) */}
          <div className="mt-3 flex flex-wrap gap-2 md:hidden">
            {profile.roles.map((role) => (
              <span
                key={role}
                className="rounded-full border border-pink-400/30 bg-[#32082e]/75 px-3 py-1 text-[11px] font-medium text-pink-100/95"
              >
                {role}
              </span>
            ))}
          </div>

          {/* Desktop 3 Sub-roles with gold dots (md+) */}
          <p className="mt-2.5 hidden flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-white/90 md:flex">
            {profile.roles.map((role, index) => (
              <span key={role} className="inline-flex items-center gap-2.5">
                {index > 0 && (
                  <span className="text-[#FFD400]" aria-hidden="true">
                    •
                  </span>
                )}
                <span>{role}</span>
              </span>
            ))}
          </p>

          {/* 3 Glassmorphic Pill CTAs (full-width clean stack on small mobile, inline wrap on sm+) */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href="#work"
              className="studio-glass-pill group inline-flex w-full items-center justify-between gap-3 rounded-full px-4 py-2.5 text-xs font-semibold text-white sm:w-auto sm:justify-start sm:text-sm"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#FFD400] text-[#1f041d] shadow-sm">
                  <Code2 className="h-4 w-4 stroke-[2.4]" />
                </span>
                <span>Explore My Work</span>
              </span>
              <ChevronRight className="h-4 w-4 text-white/75 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="studio-glass-pill group inline-flex w-full cursor-pointer items-center justify-between gap-3 rounded-full px-4 py-2.5 text-xs font-semibold text-white sm:w-auto sm:justify-start sm:text-sm"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#FFD400] text-[#1f041d] shadow-sm">
                  <FileText className="h-4 w-4 stroke-[2.2]" />
                </span>
                <span>Download Résumé</span>
              </span>
              <Download className="h-4 w-4 text-white/75 transition-transform group-hover:translate-y-0.5" />
            </button>

            <a
              href={`mailto:${profile.email}`}
              title={`Connect with Mail (${profile.email})`}
              className="studio-glass-pill group inline-flex w-full items-center justify-between gap-3 rounded-full px-4 py-2.5 text-xs font-semibold text-white sm:w-auto sm:justify-start sm:text-sm"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#FFD400] text-[#1f041d] shadow-sm">
                  <Mail className="h-4 w-4 stroke-[2.2]" />
                </span>
                <span>Connect with Mail</span>
              </span>
              <ChevronRight className="h-4 w-4 text-white/75 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Circular Social Icons (GitHub, LinkedIn, Mail) */}
          <div className="mt-6 sm:mt-7">
            <SocialIcons />
          </div>
        </div>
      </div>

      {/* Bottom Motto Divider Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-6 pt-2 sm:px-10 lg:px-14">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-pink-400/70 to-pink-400/80" />
          <p className="flex items-center gap-2 font-display text-[10px] font-bold tracking-[0.22em] text-white/95 sm:gap-3 sm:text-xs sm:tracking-[0.28em]">
            {profile.motto.map((word, index) => (
              <span key={word} className="inline-flex items-center gap-2 sm:gap-3">
                {index > 0 && <span className="text-[#FFD400]">•</span>}
                <span>{word}</span>
              </span>
            ))}
          </p>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-pink-400/70 to-pink-400/80" />
        </div>
      </div>
    </section>
  );
}
