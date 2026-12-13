import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import WorkSection from "./components/WorkSection";
import SkillsSection from "./components/SkillsSection";
import ResumeSection from "./components/ResumeSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { PORTFOLIO_DATA } from "./data/portfolioData";

function downloadGeneratedResume() {
  const { profile, resume, skills } = PORTFOLIO_DATA;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${profile.fullName} — Résumé</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #18181b; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0; font-size: 28px; letter-spacing: 0.04em; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.12em; color: #9d0b73; border-bottom: 1.5px solid #e4e4e7; padding-bottom: 4px; margin-top: 26px; }
  .sub { color: #52525b; margin: 4px 0 12px; }
  .item { margin-bottom: 14px; }
  .row { display: flex; justify-content: space-between; font-weight: 700; }
  ul { margin: 6px 0 0 18px; }
</style>
</head>
<body>
  <h1>${profile.fullName}</h1>
  <div class="sub">${profile.title} • ${profile.roles.join(" • ")} | ${profile.location} | ${profile.email} | ${profile.phone}</div>
  <h2>Experience</h2>
  ${resume.experience
    .map(
      (exp) => `<div class="item">
    <div class="row"><span>${exp.role} — ${exp.org}</span><span>${exp.period}</span></div>
    <ul>${exp.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
  </div>`
    )
    .join("")}
  <h2>Education</h2>
  ${resume.education
    .map(
      (edu) => `<div class="item">
    <div class="row"><span>${edu.degree} — ${edu.institution}</span><span>${edu.period}</span></div>
    <div>${edu.details}</div>
  </div>`
    )
    .join("")}
  <h2>Skills</h2>
  ${skills.map((s) => `<div><strong>${s.group}:</strong> ${s.items.map((item) => item.name).join(", ")}</div>`).join("")}
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Jatoth_Akhil_Resume.html";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const ids = PORTFOLIO_DATA.navLinks.map((n) => n.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#120412] text-white">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection onDownloadResume={downloadGeneratedResume} />
        <AboutSection />
        <WorkSection />
        <SkillsSection />
        <ResumeSection onDownloadResume={downloadGeneratedResume} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
