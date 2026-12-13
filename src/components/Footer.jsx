import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import SocialIcons from "./SocialIcons";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const { profile } = PORTFOLIO_DATA;

  return (
    <footer className="relative border-t border-pink-500/20 bg-[#0d020d] pt-14 pb-8 print:hidden">
      {/* Top Ambient Gradient Hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD400]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3.5 focus:outline-none"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFD400]/10 ring-1 ring-[#FFD400]/40">
                <svg viewBox="0 0 36 36" fill="none" className="h-6 w-6" aria-hidden="true">
                  <path d="M9 28L15.5 8H20.5L14 28H9Z" fill="#FFD400" />
                  <path d="M19 28L25.5 8H30.5L24 28H19Z" fill="#FFFFFF" />
                  <path
                    d="M6 19.5L29 14.5"
                    stroke="#FF2DB2"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="h-5 w-px bg-white/30" aria-hidden="true" />
              <span className="font-display text-sm font-bold tracking-[0.2em] text-white">
                {profile.firstName} {profile.lastName}
              </span>
            </a>

            <p className="max-w-sm text-xs leading-relaxed text-pink-100/70 sm:text-sm">
              Full-Stack &amp; Web Developer crafting fast, scalable, and
              user-focused web applications from {profile.location}.
            </p>

            <div className="pt-1">
              <SocialIcons size="sm" />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFD400]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm md:grid-cols-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-pink-100/75 transition hover:text-[#FFD400]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Back to Top */}
          <div className="flex flex-col justify-between gap-6 md:col-span-4">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFD400]">
                Direct Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2.5 text-pink-100/80 transition hover:text-[#FFD400]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FFD400]" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.phoneHref}
                    className="inline-flex items-center gap-2.5 text-pink-100/80 transition hover:text-[#FFD400]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#FFD400]" />
                    <span>{profile.phone}</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5 text-pink-100/75">
                  <MapPin className="h-4 w-4 shrink-0 text-[#FFD400]" />
                  <span>{profile.location}</span>
                </li>
              </ul>
            </div>

            <div>
              <a
                href="#home"
                className="inline-flex items-center gap-2 rounded-full border border-pink-400/35 bg-pink-500/10 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#FFD400] hover:text-[#FFD400]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Back to Top
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Motto Row */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-pink-100/55">
            © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
          </p>
          <p className="flex items-center gap-2.5 font-display text-[11px] font-bold tracking-[0.24em] text-white/75">
            {profile.motto.map((word, index) => (
              <span key={word} className="inline-flex items-center gap-2.5">
                {index > 0 && <span className="text-[#FFD400]">•</span>}
                <span>{word}</span>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
