import { useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, FolderGit2, Github, Layers, X } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

function ProjectThumbnail({ type, urlLabel }) {
  return (
    <div className="relative h-40 w-full overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#340930] via-[#1c051a] to-[#120412] p-4">
      {/* Mini browser bar */}
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </div>
        <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-pink-100/70">
          {urlLabel}
        </span>
      </div>

      {/* Mini UI wireframe per project */}
      {type === "kanban" && (
        <div className="grid grid-cols-3 gap-2">
          {["To Do", "In Progress", "Done"].map((col, idx) => (
            <div
              key={col}
              className="rounded-lg border border-white/10 bg-black/30 p-2"
            >
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[9px] font-semibold text-pink-100/80">{col}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx === 2 ? "bg-emerald-400" : "bg-[#FFD400]"
                  }`}
                />
              </div>
              <div className="space-y-1.5">
                <div className="h-3 rounded bg-white/10" />
                <div className="h-3 w-4/5 rounded bg-pink-500/20" />
              </div>
            </div>
          ))}
        </div>
      )}

      {type === "store" && (
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-lg border border-white/10 bg-black/30 p-2"
            >
              <div className="mb-1.5 h-10 rounded bg-gradient-to-br from-pink-500/30 to-[#FFD400]/20" />
              <div className="h-2 w-3/4 rounded bg-white/15" />
              <div className="mt-1 flex items-center justify-between">
                <span className="h-2 w-1/3 rounded bg-[#FFD400]/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-pink-400/50" />
              </div>
            </div>
          ))}
        </div>
      )}

      {type === "analytics" && (
        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-5 space-y-1.5">
            <div className="rounded-lg border border-white/10 bg-black/30 p-2">
              <div className="h-1.5 w-1/2 rounded bg-pink-200/40" />
              <div className="mt-1.5 h-3 w-3/4 rounded bg-[#FFD400]/75" />
            </div>
            <div className="rounded-lg border border-white/10 bg-black/30 p-2">
              <div className="h-1.5 w-2/3 rounded bg-pink-200/40" />
              <div className="mt-1.5 h-3 w-1/2 rounded bg-pink-400/70" />
            </div>
          </div>
          <div className="col-span-7 flex items-end gap-1.5 rounded-lg border border-white/10 bg-black/30 p-2.5">
            {[42, 70, 52, 88, 65, 95].map((h, idx) => (
              <div
                key={idx}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t ${
                  idx === 5 ? "bg-[#FFD400]" : "bg-pink-500/60"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function WorkSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PORTFOLIO_DATA.projects.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="relative border-t border-pink-500/15 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Centered Header matching About Me, Skills, Education & Contact */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-2.5">
            <FolderGit2 className="h-6 w-6 text-[#FFD400]" />
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Projects &amp; Web Applications
            </h2>
          </div>
          <div className="mx-auto mt-3 h-[3px] w-28 rounded-full bg-gradient-to-r from-[#d90b91] to-[#FFD400]" />
          <p className="mx-auto mt-4 max-w-2xl text-sm text-pink-100/75">
            Full-stack web applications engineered for clean UI, reliable REST APIs, and scalable data models.
          </p>

          {/* Centered Category Filter Pills */}
          <div
            className="mt-7 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Project categories"
          >
            {categories.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? "bg-[#FFD400] text-[#1a0418] shadow-[0_0_20px_rgba(255,212,0,0.3)]"
                      : "border border-pink-400/25 bg-[#2a0726]/60 text-pink-100/80 hover:border-pink-400/60 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Symmetrical Project Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="studio-card flex flex-col overflow-hidden rounded-2xl"
            >
              <ProjectThumbnail
                type={project.previewType}
                urlLabel={project.urlLabel}
              />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFD400]">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs font-semibold text-pink-200/45">
                      {project.code}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-pink-100/80 sm:text-sm">
                    {project.description}
                  </p>

                  {/* Key Highlights 2x2 Grid */}
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {project.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/25 px-2.5 py-2 text-[11px] font-medium text-pink-100/85"
                      >
                        <CheckCircle2 className="h-3 w-3 shrink-0 text-[#FFD400]" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  {/* Single-row Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-pink-100/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 transition hover:text-[#FFD400]"
                    >
                      <Github className="h-4 w-4" />
                      Source Code
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#FFD400] transition hover:underline"
                    >
                      Overview
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Clean Project Architecture Overview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-pink-400/35 bg-[#1b0519] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <ProjectThumbnail
              type={selectedProject.previewType}
              urlLabel={selectedProject.urlLabel}
            />
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFD400]">
                    {selectedProject.category} • Architecture Overview
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close project overview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-pink-100/80">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-pink-200/70">
                  <Layers className="h-3.5 w-3.5 text-[#FFD400]" />
                  Core Features &amp; Capabilities
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {selectedProject.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs font-medium text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FFD400]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="cursor-pointer rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/10"
                >
                  Close
                </button>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD400] px-5 py-2 text-xs font-bold text-[#1a0418] transition hover:bg-[#ffe14d]"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
