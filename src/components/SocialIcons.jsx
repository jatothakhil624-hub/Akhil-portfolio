import { Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

function renderSocialGlyph(icon) {
  switch (icon) {
    case "github":
      return <Github className="h-4 w-4" />;
    case "linkedin":
      return <Linkedin className="h-4 w-4" />;
    case "mail":
      return <Mail className="h-4 w-4" />;
    default:
      return null;
  }
}

export default function SocialIcons({ size = "md" }) {
  const dim = size === "sm" ? "h-9 w-9" : "h-10 w-10";

  return (
    <div className="flex flex-wrap items-center gap-3">
      {PORTFOLIO_DATA.socials.map((social) => {
        const isMail = social.href.startsWith("mailto:");
        return (
          <a
            key={social.name}
            href={social.href}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noreferrer"}
            title={`${social.name} (${social.handle})`}
            aria-label={`${social.name} (${social.handle})`}
            className={`${dim} flex items-center justify-center rounded-full border border-pink-400/50 bg-[#2b0727]/65 text-white/95 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#FFD400] hover:bg-pink-600/40 hover:text-[#FFD400] hover:shadow-[0_0_16px_rgba(255,212,0,0.3)]`}
          >
            {renderSocialGlyph(social.icon)}
          </a>
        );
      })}
    </div>
  );
}
