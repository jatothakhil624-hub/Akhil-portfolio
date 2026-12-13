import { ChevronRight, Code2, Download, FileText, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import SocialIcons from "./SocialIcons";

export default function HeroSection({ onDownloadResume }) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#2b0528]"
    >
      {/* Full-bleed Studio Photo */}
      <img
        src="/hero-studio.jpg"
        alt="Jatoth Akhil in magenta studio with laptop and desk"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[76%_center] md:object-[70%_center] lg:object-center"
      />

      {/* Gradient Scrim so typography reads crisply over the studio left space */}
      <div className="hero-vignette pointer-events-none absolute inset-0" />

      {/* Spacer for fixed navbar */}
      <div className="h-20 sm:h-24" />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-10 sm:px-10 lg:px-14">
        <div className="max-w-2xl">
          {/* Greeting */}
          <p className="mb-2 text-xs font-semibold tracking-[0.28em] text-[#FFD400] sm:text-sm">
            {profile.greeting}
          </p>

          {/* Hero Name matching mockup stacked bold italic */}
          <h1 className="font-display font-black italic uppercase tracking-tight leading-[0.9]">
            <span className="block text-[3.1rem] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] sm:text-[4.6rem] lg:text-[5.5rem]">
              {profile.firstName}
            </span>
            <span className="block text-[3.1rem] text-[#FFD400] drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] sm:text-[4.6rem] lg:text-[5.5rem]">
              {profile.lastName}
            </span>
          </h1>

          {/* Role Title */}
          <h2 className="mt-4 font-display text-xl font-bold tracking-tight text-white sm:text-2xl md:text-[1.75rem]">
            {profile.title}
          </h2>

          {/* 3 Sub-roles with gold dots */}
          <p className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-white/90 sm:text-sm">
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

          {/* 3 Glassmorphic Pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="studio-glass-pill group inline-flex items-center gap-3 rounded-full px-4 py-2.5 text-xs font-semibold text-white sm:text-sm"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#FFD400] text-[#1f041d] shadow-sm">
                <Code2 className="h-4 w-4 stroke-[2.4]" />
              </span>
              <span>Explore My Work</span>
              <ChevronRight className="h-4 w-4 text-white/75 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="studio-glass-pill group inline-flex cursor-pointer items-center gap-3 rounded-full px-4 py-2.5 text-xs font-semibold text-white sm:text-sm"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#FFD400] text-[#1f041d] shadow-sm">
                <FileText className="h-4 w-4 stroke-[2.2]" />
              </span>
              <span>Download Résumé</span>
              <Download className="h-4 w-4 text-white/75 transition-transform group-hover:translate-y-0.5" />
            </button>

            <a
              href={`mailto:${profile.email}`}
              title={`Connect with Mail (${profile.email})`}
              className="studio-glass-pill group inline-flex items-center gap-3 rounded-full px-4 py-2.5 text-xs font-semibold text-white sm:text-sm"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#FFD400] text-[#1f041d] shadow-sm">
                <Mail className="h-4 w-4 stroke-[2.2]" />
              </span>
              <span>Connect with Mail</span>
              <ChevronRight className="h-4 w-4 text-white/75 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Circular Social Icons (GitHub, LinkedIn, Mail) */}
          <div className="mt-7">
            <SocialIcons />
          </div>
        </div>
      </div>

      {/* Bottom Motto Divider Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-6 pt-2 sm:px-10 lg:px-14">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-pink-400/70 to-pink-400/80" />
          <p className="flex items-center gap-3 font-display text-[11px] font-bold tracking-[0.28em] text-white/95 sm:text-xs">
            {profile.motto.map((word, index) => (
              <span key={word} className="inline-flex items-center gap-3">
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
