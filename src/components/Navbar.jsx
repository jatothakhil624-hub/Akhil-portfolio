import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#150415]/85 backdrop-blur-md border-b border-pink-500/20 shadow-lg shadow-black/30"
          : "bg-gradient-to-b from-[#150415]/60 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
        {/* Left Brand Mark matching mockup */}
        <a
          href="#home"
          className="group flex items-center gap-3.5 focus:outline-none"
          aria-label="Jatoth Akhil Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFD400]/10 ring-1 ring-[#FFD400]/40 transition group-hover:bg-[#FFD400]/20 group-hover:ring-[#FFD400]">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path
                d="M9 28L15.5 8H20.5L14 28H9Z"
                fill="#FFD400"
              />
              <path
                d="M19 28L25.5 8H30.5L24 28H19Z"
                fill="#FFFFFF"
              />
              <path
                d="M6 19.5L29 14.5"
                stroke="#FF2DB2"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="h-5 w-px bg-white/35" aria-hidden="true" />
          <span className="font-display text-xs font-bold tracking-[0.22em] text-white/95 sm:text-sm">
            JATOTH AKHIL
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {PORTFOLIO_DATA.navLinks.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-xs font-semibold tracking-[0.16em] transition-colors ${
                  isActive
                    ? "text-[#FFD400]"
                    : "text-white/85 hover:text-[#FFD400]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#FFD400] transition-all duration-300 ${
                    isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-pink-400/35 bg-[#2a0726]/70 text-white md:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-pink-500/20 bg-[#180518]/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile Primary">
            {PORTFOLIO_DATA.navLinks.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-xs font-semibold tracking-[0.18em] transition ${
                    isActive
                      ? "bg-pink-600/25 text-[#FFD400]"
                      : "text-white/85 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
