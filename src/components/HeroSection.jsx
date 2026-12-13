import { ChevronRight, Code2, Download, FileText, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import SocialIcons from "./SocialIcons";

export default function HeroSection({ onDownloadResume }) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_top,_#4a0942_0%,_#240522_45%,_#120412_100%)] md:bg-[#2b0528]"
    >
      {/* Desktop Full-Bleed Studio Photo (md+) */}
      <img
        src="/hero-studio.jpg"
        alt="Jatoth Akhil in magenta studio with laptop and desk"
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-[70%_center] md:block lg:object-center"
      />

      {/* Desktop Gradient Scrim (md+) */}
      <div className="hero-vignette pointer-events-none absolute inset-0 hidden md:block" />

      {/* Mobile Framed Studio Portrait (< md) */}
      <div className="relative z-10 mx-auto mt-[74px] w-full max-w-md px-5 md:hidden">
        <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-pink-400/30 bg-[#2b0528] shadow-[0_14px_40px_rgba(217,11,145,0.28)] sm:h-60">
          <img
            src="/hero-studio.jpg"
            alt="Jatoth Akhil in magenta studio"
            className="h-full w-full scale-[1.22] object-cover object-[70%_12%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#190418]/75 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#140414]/80 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Available for Roles
          </div>
        </div>
      </div>

      {/* Desktop Spacer for fixed navbar */}
      <div className="hidden h-24 md:block" />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-5 sm:px-10 md:py-10 lg:px-14">
        <div className="w-full max-w-2xl text-center md:text-left">
          {/* Greeting */}
          <p className="mb-1 text-[11px] font-semibold tracking-[0.28em] text-[#FFD400] sm:mb-2 sm:text-sm">
            {profile.greeting}
          </p>

          {/* Hero Name */}
          <h1 className="font-display font-black italic uppercase tracking-tight leading-[0.92]">
            <span className="block text-[2.45rem] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] sm:text-[4.2rem] lg:text-[5.5rem]">
              {profile.firstName}
            </span>
            <span className="block text-[2.45rem] text-[#FFD400] drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] sm:text-[4.2rem] lg:text-[5.5rem]">
              {profile.lastName}
            </span>
          </h1>

          {/* Role Title */}
          <h2 className="mt-2.5 font-display text-lg font-bold tracking-tight text-white sm:mt-4 sm:text-2xl md:text-[1.75rem]">
            {profile.title}
          </h2>

          {/* Mobile Role Chips (< md) */}
          <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 md:hidden">
            {profile.roles.map((role) => (
              <span
                key={role}
                className="rounded-full border border-pink-400/25 bg-[#32082e]/80 px-2.5 py-1 text-[11px] font-medium text-pink-100/95"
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

          {/* Mobile Compact 2+1 CTA Grid (< sm) */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:hidden">
            <a
              href="#work"
              className="studio-glass-pill inline-flex items-center justify-center gap-2 rounded-2xl px-3 py-2.5 text-xs font-semibold text-white"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FFD400] text-[#1f041d]">
                <Code2 className="h-3.5 w-3.5 stroke-[2.4]" />
              </span>
              <span>My Work</span>
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="studio-glass-pill inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-3 py-2.5 text-xs font-semibold text-white"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FFD400] text-[#1f041d]">
                <FileText className="h-3.5 w-3.5 stroke-[2.2]" />
              </span>
              <span>Résumé</span>
            </button>

            <a
              href={`mailto:${profile.email}`}
              title={`Connect with Mail (${profile.email})`}
              className="studio-glass-pill col-span-2 inline-flex items-center justify-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-semibold text-white"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FFD400] text-[#1f041d]">
                <Mail className="h-3.5 w-3.5 stroke-[2.2]" />
              </span>
              <span>Connect with Mail</span>
              <ChevronRight className="h-4 w-4 text-white/75" />
            </a>
          </div>

          {/* Tablet/Desktop 3 Glassmorphic Pill CTAs (sm+) */}
          <div className="mt-8 hidden flex-wrap items-center justify-center gap-3.5 sm:flex md:justify-start">
            <a
              href="#work"
              className="studio-glass-pill group inline-flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold text-white"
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
              className="studio-glass-pill group inline-flex cursor-pointer items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold text-white"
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
              className="studio-glass-pill group inline-flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#FFD400] text-[#1f041d] shadow-sm">
                <Mail className="h-4 w-4 stroke-[2.2]" />
              </span>
              <span>Connect with Mail</span>
              <ChevronRight className="h-4 w-4 text-white/75 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Circular Social Icons (centered on mobile, left on desktop) */}
          <div className="mt-5 flex justify-center sm:mt-7 md:justify-start">
            <SocialIcons />
          </div>
        </div>
      </div>

      {/* Bottom Motto Divider Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-5 pt-1 sm:px-10 sm:pb-6 lg:px-14">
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
