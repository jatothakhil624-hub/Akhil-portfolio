export default function TechIcon({ id }) {
  switch (id) {
    case "html5":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#E34F26" d="M5 3h22l-2 22.5L16 28l-9-2.5L5 3z" />
          <path fill="#EF652A" d="M16 5v21l7.3-2L25 5H16z" />
          <path fill="#FFF" d="M16 12.5h-4.4l-.3-3.2H16V6.2H8.2l.8 9.4H16v-3.1zm0 8.1l-3.6-1-.2-2.6H9.1l.4 5 6.5 1.8v-3.2z" />
          <path fill="#EBEBEB" d="M16 12.5v3.1h3.9l-.4 4-3.5 1v3.2l6.5-1.8.8-9.5H16zm0-6.3v3.1h7.5l.3-3.1H16z" />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#1572B6" d="M5 3h22l-2 22.5L16 28l-9-2.5L5 3z" />
          <path fill="#33A9DC" d="M16 5v21l7.3-2L25 5H16z" />
          <path fill="#FFF" d="M16 12.6H9.5l.3 3.1H16v-3.1zm0-6.4H8.8l.3 3.1H16V6.2zm0 14.4l-3.6-1-.2-2.5H9.1l.4 4.9 6.5 1.8v-3.2z" />
          <path fill="#EBEBEB" d="M16 12.6v3.1h3.8l-.4 3.9-3.4 1v3.2l6.4-1.8.9-9.4H16zm0-6.4v3.1h7.2l-.3 3.3h3.1l.5-6.4H16z" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <rect width="26" height="26" x="3" y="3" rx="4" fill="#F7DF1E" />
          <path
            fill="#111"
            d="M17.3 22.6c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.9-.7-1.2-1.8-1.7l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 2l-1.9 1.2c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.6l2-1.2zm-7.8.2c.4.7.8 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.5c0 2.6-1.5 3.7-3.7 3.7-2 0-3.2-1-3.8-2.3l2.1-1.2z"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <rect width="26" height="26" x="3" y="3" rx="4" fill="#3178C6" />
          <path
            fill="#FFF"
            d="M14.7 16.4h-2.9v8.8H9.4v-8.8H6.5v-2.1h8.2v2.1zm1.8 6.4c.6.5 1.5.9 2.6.9 1 0 1.6-.4 1.6-1 0-.7-.5-1-1.9-1.5-2-.7-3.1-1.7-3.1-3.4 0-2 1.6-3.4 4-3.4 1.4 0 2.4.3 3.2.8l-.7 2c-.6-.4-1.4-.7-2.4-.7-.9 0-1.5.4-1.5 1 0 .7.6 1 2 1.5 2 .7 3 1.8 3 3.5 0 2.1-1.6 3.5-4.3 3.5-1.5 0-2.8-.4-3.5-1l1-2.2z"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M16 8.5c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1.1 2.6 1.9 1.3 1.4 2.9 3 6.5 3 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1.1-2.6-1.9-1.3-1.4-2.9-3-6.5-3zm-7 8.5c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1.1 2.6 1.9 1.3 1.4 2.9 3 6.5 3 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1.1-2.6-1.9-1.3-1.4-2.9-3-6.5-3z"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.5">
            <ellipse cx="16" cy="16" rx="12" ry="4.8" />
            <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#0B0B0D" stroke="#FFF" strokeWidth="1.4" />
          <path fill="#FFF" d="M11.5 10.5h2l7.8 11.4-1.8 1.1-6-8.9v7.4h-2v-11zm7.5 0h2v7.2l-2-2.9v-4.3z" />
        </svg>
      );
    case "redux":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="none" stroke="#764ABC" strokeWidth="2.2" strokeDasharray="18 6" />
          <circle cx="12" cy="19" r="2.2" fill="#9E77ED" />
          <circle cx="20.5" cy="18.5" r="2.2" fill="#9E77ED" />
          <circle cx="16" cy="11" r="2.2" fill="#9E77ED" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#539E43" d="M16 3l11 6.4v13.2L16 29 5 22.6V9.4L16 3z" />
          <text x="16" y="19.5" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            JS
          </text>
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <rect width="26" height="26" x="3" y="3" rx="6" fill="#1F1F24" stroke="#A1A1AA" strokeWidth="1.2" />
          <text x="16" y="20" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700" fontFamily="sans-serif">
            ex
          </text>
        </svg>
      );
    case "rest":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <rect width="26" height="26" x="3" y="3" rx="6" fill="#0EA5E9" fillOpacity="0.18" stroke="#38BDF8" strokeWidth="1.4" />
          <path fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M11 12l-4 4 4 4m10-8l4 4-4 4m-3-9l-4 10" />
        </svg>
      );
    case "graphql":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <polygon points="16,4 26.4,10 26.4,22 16,28 5.6,22 5.6,10" fill="none" stroke="#E535AB" strokeWidth="1.8" />
          <polygon points="16,5 25.5,21.5 6.5,21.5" fill="none" stroke="#E535AB" strokeWidth="1.6" />
          <circle cx="16" cy="4" r="2" fill="#E535AB" />
          <circle cx="26.4" cy="10" r="2" fill="#E535AB" />
          <circle cx="26.4" cy="22" r="2" fill="#E535AB" />
          <circle cx="16" cy="28" r="2" fill="#E535AB" />
          <circle cx="5.6" cy="22" r="2" fill="#E535AB" />
          <circle cx="5.6" cy="10" r="2" fill="#E535AB" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#336791" />
          <path fill="#FFF" d="M16 8.5c-4.2 0-7 2.8-7 6.8 0 2.7 1.2 4.7 3.1 5.8.4.2.7.8.7 1.4v2h2.2v-2.6c0-.8.5-1.2 1-1.2s1 .4 1 1.2v2.6h2.2v-2c0-.6.3-1.2.7-1.4 1.9-1.1 3.1-3.1 3.1-5.8 0-4-2.8-6.8-7-6.8z" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#47A248" d="M16 3.5c4 4.8 6.5 9.2 6.5 13.7 0 4.4-2.4 7.7-5.8 9.2v2.4h-1.4v-2.4c-3.4-1.5-5.8-4.8-5.8-9.2 0-4.5 2.5-8.9 6.5-13.7z" />
          <path fill="#81C784" d="M16 3.5v22.9c3.4-1.5 5.8-4.8 5.8-9.2 0-4.5-2.1-8.9-5.8-13.7z" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <rect width="26" height="26" x="3" y="3" rx="6" fill="#00618A" />
          <text x="16" y="19.5" textAnchor="middle" fill="#F29111" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            SQL
          </text>
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#007ACC" d="M22.5 3.5L11.8 13.3 6.8 9.5 4.5 10.7v10.6l2.3 1.2 5-3.8L22.5 28.5l5-2.3V5.8l-5-2.3zm0 6.5v12l-7-6 7-6z" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <rect width="20" height="20" x="6" y="6" rx="3" transform="rotate(45 16 16)" fill="#F05032" />
          <path stroke="#FFF" strokeWidth="2" strokeLinecap="round" d="M13 10.5L19.5 17M16 13.5v8" />
          <circle cx="16" cy="13.5" r="2" fill="#FFF" />
          <circle cx="16" cy="21.5" r="2" fill="#FFF" />
          <circle cx="20" cy="17.5" r="2" fill="#FFF" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path
            fill="#FFF"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3.5C9.1 3.5 3.5 9.1 3.5 16c0 5.5 3.6 10.2 8.5 11.9.6.1.9-.3.9-.6v-2.2c-3.5.7-4.2-1.5-4.2-1.5-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.8-.3-5.7-1.4-5.7-6.2 0-1.4.5-2.5 1.3-3.4-.1-.3-.6-1.6.1-3.3 0 0 1.1-.3 3.4 1.3 1-.3 2.1-.4 3.2-.4s2.2.1 3.2.4c2.4-1.6 3.4-1.3 3.4-1.3.7 1.7.2 3 .1 3.3.8.9 1.3 2 1.3 3.4 0 4.8-2.9 5.9-5.7 6.2.4.4.8 1.1.8 2.3v3.4c0 .3.2.7.9.6 4.9-1.7 8.5-6.4 8.5-11.9C28.5 9.1 22.9 3.5 16 3.5z"
          />
        </svg>
      );
    case "postman":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#FF6C37" />
          <path fill="#FFF" d="M21.4 10.6l-7.8 3.6 2.8 2.8 3.6-7.8 1.4 1.4zm-5.2 7.6l-3.6 3.6 1.4 1.4 3.6-3.6-1.4-1.4z" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#2496ED" d="M13 9h3v3h-3V9zm4 0h3v3h-3V9zm-8 4h3v3H9v-3zm4 0h3v3h-3v-3zm4 0h3v3h-3v-3zm4 0h3v3h-3v-3zm-16 4h22c-.4 5-4 9-10.5 9C9.5 26 5.4 22.5 5 17z" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <polygon points="16,5 28,26 4,26" fill="#FFFFFF" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <text x="16" y="16" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="800" fontFamily="sans-serif">
            aws
          </text>
          <path fill="none" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" d="M7 20.5c5.5 3.2 12.5 3.2 18 0" />
          <path fill="#FF9900" d="M24.2 19.2l2.3 1-1.3 2.2-1-3.2z" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#F24E1E" d="M12 4h4v8h-4a4 4 0 010-8z" />
          <path fill="#FF7262" d="M16 4h4a4 4 0 010 8h-4V4z" />
          <path fill="#A259FF" d="M12 12h4v8h-4a4 4 0 010-8z" />
          <path fill="#1ABCFE" d="M20 12a4 4 0 110 8 4 4 0 010-8z" />
          <path fill="#0ACF83" d="M12 20h4v4a4 4 0 01-4-4z" />
        </svg>
      );
    case "vite":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#646CFF" d="M27.5 6.5L16.5 26.5c-.3.5-1 .5-1.3 0L4.5 6.5c-.3-.6.2-1.2.8-1.1l10.7 2 10.7-2c.6-.1 1.1.5.8 1.1z" />
          <path fill="#FFD400" d="M19.5 4.5l-6.8 1.4L11.5 16l3.3-.8-.9 5.5 6.2-9.5-3.2.7 2.6-7.4z" />
        </svg>
      );
    case "prisma":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinejoin="round" d="M16 4L5.5 22.5 16 27.5l10.5-5L16 4z" />
          <path fill="#38BDF8" fillOpacity="0.25" d="M16 4v23.5l10.5-5L16 4z" />
        </svg>
      );
    default:
      return (
        <span className="h-7 w-7 shrink-0 rounded-md bg-pink-500/30" />
      );
  }
}
