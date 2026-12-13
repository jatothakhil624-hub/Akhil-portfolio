import { Cpu } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import TechIcon from "./TechIcon";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="studio-section-glow relative border-t border-pink-500/15 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Centered Heading */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-2.5">
            <Cpu className="h-6 w-6 text-[#FFD400]" />
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Technical Skills
            </h2>
          </div>
          <div className="mx-auto mt-3 h-[3px] w-28 rounded-full bg-gradient-to-r from-[#d90b91] to-[#FFD400]" />
        </div>

        {/* Category Sections matching reference 5-col icon grid */}
        <div className="mt-12 space-y-12">
          {PORTFOLIO_DATA.skills.map((category) => (
            <div key={category.group}>
              <h3 className="mb-5 font-display text-lg font-bold text-white sm:text-xl">
                {category.group}
              </h3>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-4 lg:grid-cols-5">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="studio-card flex items-center gap-2.5 rounded-xl px-3 py-3 sm:gap-3.5 sm:px-4 sm:py-3.5"
                  >
                    <TechIcon id={skill.id} />
                    <span className="truncate text-xs font-semibold text-white/95 sm:text-sm">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
