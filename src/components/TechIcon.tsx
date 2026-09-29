export type IconKey = "html" | "css" | "js" | "git" | "react" | "node" | "express" | "mongo" | "api" | "deploy";

interface Props {
  name: IconKey;
  size?: number;
}

/** Small hand-built SVG logos (no external image requests). */
export default function TechIcon({ name, size = 48 }: Props) {
  const common = { width: size, height: size, viewBox: "0 0 48 48", "aria-hidden": true } as const;
  switch (name) {
    case "html":
      return (
        <svg {...common}>
          <path d="M8 5h32l-3 33-13 5-13-5z" fill="#e44d26" />
          <path d="M24 8v32l10.5-3.8L37 8z" fill="#f16529" />
          <text x="24" y="29" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff" fontFamily="Arial">5</text>
        </svg>
      );
    case "css":
      return (
        <svg {...common}>
          <path d="M8 5h32l-3 33-13 5-13-5z" fill="#1572b6" />
          <path d="M24 8v32l10.5-3.8L37 8z" fill="#33a9dc" />
          <text x="24" y="29" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff" fontFamily="Arial">3</text>
        </svg>
      );
    case "js":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="36" height="36" rx="3" fill="#f7df1e" />
          <text x="38" y="38" textAnchor="end" fontSize="17" fontWeight="800" fill="#111" fontFamily="Arial">JS</text>
        </svg>
      );
    case "git":
      return (
        <svg {...common}>
          <rect x="9" y="9" width="30" height="30" rx="4" transform="rotate(45 24 24)" fill="#f05033" />
          <g stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M20 16v16M20 24c0 0 8-1 8-8" />
          </g>
          <g fill="#fff"><circle cx="20" cy="16" r="3.2" /><circle cx="20" cy="32" r="3.2" /><circle cx="28" cy="16" r="3.2" /></g>
        </svg>
      );
    case "react":
      return (
        <svg {...common}>
          <g fill="none" stroke="#00b8d9" strokeWidth="2.4">
            <ellipse cx="24" cy="24" rx="19" ry="7.5" />
            <ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(60 24 24)" />
            <ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(120 24 24)" />
          </g>
          <circle cx="24" cy="24" r="3.4" fill="#00b8d9" />
        </svg>
      );
    case "node":
      return (
        <svg {...common}>
          <path d="M24 4l17 10v20L24 44 7 34V14z" fill="#3c873a" />
          <text x="24" y="30" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff" fontFamily="Arial">N</text>
        </svg>
      );
    case "express":
      return (
        <svg {...common}>
          <rect x="5" y="9" width="38" height="30" rx="6" fill="#fff" stroke="#333" strokeWidth="2.5" />
          <text x="24" y="31" textAnchor="middle" fontSize="19" fontStyle="italic" fontWeight="700" fill="#333" fontFamily="Georgia, serif">ex</text>
        </svg>
      );
    case "mongo":
      return (
        <svg {...common}>
          <path d="M24 3c6 7 10 13 10 21 0 6-3.500 10.500-9 12.500L24 45l-1-8.500C17.500 34.500 14 30 14 24 14 16 18 10 24 3z" fill="#47a248" />
          <path d="M24 3v42" stroke="#d6f0d3" strokeWidth="2" />
        </svg>
      );
    case "api":
      return (
        <svg {...common}>
          <path d="M14 36a8 8 0 0 1-1.500-15.900A11 11 0 0 1 34 17a9 9 0 0 1 2 18z" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.2" strokeLinejoin="round" />
          <text x="24" y="31" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1d4ed8" fontFamily="Arial">API</text>
        </svg>
      );
    case "deploy":
      return (
        <span style={{ fontSize: size * 0.8, lineHeight: 1 }} aria-hidden>
          🚀
        </span>
      );
  }
}
