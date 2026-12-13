import {
  ArrowRight,
  Code2,
  Database,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  Phone,
  Server,
  User,
} from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

const COMPETENCY_GRID = [
  {
    title: "Full-Stack Dev",
    detail: "End-to-end architecture",
    icon: Globe,
  },
  {
    title: "React & Next.js",
    detail: "Component-driven UI",
    icon: Layers,
  },
  {
    title: "Node.js & APIs",
    detail: "REST & GraphQL services",
    icon: Server,
  },
  {
    title: "Databases",
    detail: "PostgreSQL & MongoDB",
    icon: Database,
  },
  {
    title: "UI / UX Craft",
    detail: "Responsive & accessible",
    icon: Palette,
  },
  {
    title: "Clean Code",
    detail: "Performance & scale",
    icon: Code2,
  },
];

export default function AboutSection() {
  const { profile, socials } = PORTFOLIO_DATA;
  const linkedin = socials.find((s) => s.icon === "linkedin");
  const github = socials.find((s) => s.icon === "github");

  const infoRows = [
    {
      label: "EMAIL",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      badgeClass: "bg-violet-600/90 text-white",
    },
    {
      label: "PHONE",
      value: profile.phone,
      href: profile.phoneHref,
      icon: Phone,
      badgeClass: "bg-sky-600/90 text-white",
    },
    {
      label: "LINKEDIN",
      value: linkedin?.handle || "Jatoth Akhil",
      href: linkedin?.href,
      external: true,
      icon: Linkedin,
      badgeClass: "bg-blue-600/90 text-white",
    },
    {
      label: "GITHUB",
      value: github?.handle || "jatothakhil624-hub",
      href: github?.href,
      external: true,
      icon: Github,
      badgeClass: "bg-zinc-800 text-white border border-white/15",
    },
    {
      label: "LOCATION",
      value: profile.location,
      icon: MapPin,
      badgeClass: "bg-rose-500/90 text-white",
    },
  ];

  return (
    <section
      id="about"
      className="studio-section-glow relative border-t border-pink-500/15 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Centered Heading */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-2.5">
            <User className="h-6 w-6 text-[#FFD400]" />
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              About Me
            </h2>
          </div>
          <div className="mx-auto mt-3 h-[3px] w-28 rounded-full bg-gradient-to-r from-[#d90b91] to-[#FFD400]" />
        </div>

        {/* 2-Column Layout */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Contact Info Card */}
          <div className="lg:col-span-5">
            <div className="studio-card rounded-3xl p-6 sm:p-7">
              <div className="divide-y divide-white/10">
                {infoRows.map((row) => {
                  const Icon = row.icon;
                  const content = (
                    <div className="flex items-center gap-4 py-3.5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-md ${row.badgeClass}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-pink-200/60">
                          {row.label}
                        </p>
                        <p className="truncate text-sm font-semibold text-white">
                          {row.value}
                        </p>
                      </div>
                    </div>
                  );

                  if (!row.href) {
                    return <div key={row.label}>{content}</div>;
                  }

                  return (
                    <a
                      key={row.label}
                      href={row.href}
                      target={row.external ? "_blank" : undefined}
                      rel={row.external ? "noreferrer" : undefined}
                      className="block rounded-lg transition hover:bg-white/[0.04]"
                    >
                      {content}
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 flex justify-center pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d90b91] to-[#ff3b6b] px-7 py-2.5 text-sm font-bold text-white shadow-lg shadow-pink-600/30 transition hover:brightness-110"
                >
                  Contact Me
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Bio & Aligned Competency Grid */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-pink-300/85">
              Web Developer • Tech Enthusiast • Full-Stack Developer
            </p>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Hi, I&apos;m{" "}
              <span className="text-[#FFD400]">{profile.fullName}</span>
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-pink-100/80 sm:text-[15px]">
              <p className="border-l-2 border-[#FFD400]/85 pl-4 text-white/95">
                I&apos;m a{" "}
                <strong className="font-semibold text-white">
                  B.Tech CSE (2024–2028)
                </strong>{" "}
                student at{" "}
                <strong className="font-semibold text-white">
                  Malla Reddy Engineering College
                </strong>{" "}
                and a{" "}
                <strong className="font-semibold text-white">
                  Full-Stack &amp; Web Developer
                </strong>{" "}
                based in{" "}
                <strong className="font-semibold text-white">
                  {profile.location}
                </strong>
                , focused on engineering fast, maintainable, and production-grade
                web applications.
              </p>
              <p>
                Across the frontend, I build crisp, responsive user experiences
                with{" "}
                <strong className="font-semibold text-white">React</strong>,{" "}
                <strong className="font-semibold text-white">Next.js</strong>,
                and{" "}
                <strong className="font-semibold text-white">
                  Tailwind CSS
                </strong>
                . On the backend, I design structured{" "}
                <strong className="font-semibold text-white">
                  Node.js &amp; REST/GraphQL APIs
                </strong>{" "}
                backed by reliable SQL and NoSQL data models.
              </p>
              <p>
                Driven by curiosity and clean architecture, I take full ownership
                from initial UI design to deployment—turning complex ideas into
                dependable software built for real users.
              </p>
            </div>

            {/* Symmetrical 3x2 Professional Grid */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {COMPETENCY_GRID.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex items-center gap-3 rounded-xl border border-pink-400/20 bg-[#230620]/75 px-3.5 py-3 transition hover:border-[#FFD400]/45 hover:bg-[#2e092a]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-pink-400/25 bg-pink-500/10 text-[#FFD400]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-white">
                        {item.title}
                      </p>
                      <p className="truncate text-[11px] text-pink-100/65">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
