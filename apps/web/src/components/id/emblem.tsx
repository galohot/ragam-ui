import type { EmblemMotif } from "@ragam-ui/theme-engine";
import { cn } from "@/lib/cn";

/**
 * Clean, geometric, legal-safe institutional emblem placeholder.
 * Never infringes UU 24/2009 or official K/L/P/D trademarked seals;
 * real deployments can swap in an authorized SVG via `emblemSrc`.
 */
export function GeometricEmblem({
  motif,
  primary,
  accent,
  acronym,
  emblemSrc,
  size = 36,
  className,
}: {
  motif: EmblemMotif;
  primary: string;
  accent: string;
  acronym: string;
  emblemSrc?: string | null;
  size?: number;
  className?: string;
}) {
  if (emblemSrc) {
    return (
      <img
        src={emblemSrc}
        alt={acronym}
        style={{ width: size, height: size }}
        className={cn("shrink-0 rounded-md object-contain", className)}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-label={acronym}
      className={cn("shrink-0", className)}
    >
      <rect width="40" height="40" rx="8" fill={primary} />
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="7.25" stroke="white" strokeOpacity="0.18" strokeWidth="1.5" />
      {motif === "shield" && (
        <>
          <path d="M20 7L30 11.2V20.5C30 26.8 25.6 31.4 20 33.5C14.4 31.4 10 26.8 10 20.5V11.2L20 7Z" stroke="white" strokeWidth="1.75" fill="white" fillOpacity="0.1" />
          <path d="M20 12.5L25 14.8V20.2C25 23.6 22.8 26.4 20 27.8C17.2 26.4 15 23.6 15 20.2V14.8L20 12.5Z" fill={accent} />
        </>
      )}
      {motif === "star" && (
        <>
          <polygon points="20,7 23.6,15.2 32.5,15.8 25.6,21.5 27.8,30.2 20,25.4 12.2,30.2 14.4,21.5 7.5,15.8 16.4,15.2" fill="white" fillOpacity="0.92" />
          <circle cx="20" cy="20" r="3.6" fill={accent} />
        </>
      )}
      {motif === "arch" && (
        <>
          <path d="M10 30V18C10 12.5 14.5 8 20 8C25.5 8 30 12.5 30 18V30" stroke="white" strokeWidth="2" />
          <path d="M14.5 30V19C14.5 16 17 13.5 20 13.5C23 13.5 25.5 16 25.5 19V30" fill={accent} fillOpacity="0.9" />
          <line x1="8" y1="30" x2="32" y2="30" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {motif === "diamond" && (
        <>
          <rect x="20" y="7" width="18" height="18" rx="2" transform="rotate(45 20 7)" stroke="white" strokeWidth="1.75" fill="white" fillOpacity="0.12" />
          <rect x="20" y="13.5" width="9.2" height="9.2" rx="1" transform="rotate(45 20 13.5)" fill={accent} />
        </>
      )}
      {motif === "crest" && (
        <>
          <circle cx="20" cy="20" r="11.5" stroke="white" strokeWidth="1.75" strokeDasharray="3 2" />
          <circle cx="20" cy="20" r="7" fill="white" fillOpacity="0.92" />
          <path d="M20 15.5L23.5 20L20 24.5L16.5 20L20 15.5Z" fill={accent} />
        </>
      )}
      {motif === "wave" && (
        <>
          <path d="M8 17C11 13.5 15 13.5 18 17C21 20.5 25 20.5 28 17C29.5 15.3 31 14.7 32 14.7" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8 23.5C11 20 15 20 18 23.5C21 27 25 27 28 23.5C29.5 21.8 31 21.2 32 21.2" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="20" cy="11.5" r="2.2" fill="white" />
        </>
      )}
      {motif === "compass" && (
        <>
          <circle cx="20" cy="20" r="11" stroke="white" strokeWidth="1.75" />
          <polygon points="20,10 23,20 20,30 17,20" fill="white" />
          <polygon points="10,20 20,17 30,20 20,23" fill={accent} />
        </>
      )}
      {motif === "pillars" && (
        <>
          <path d="M9 14L20 8L31 14H9Z" fill="white" fillOpacity="0.92" />
          <rect x="11.5" y="16" width="3" height="11" rx="0.8" fill="white" fillOpacity="0.85" />
          <rect x="18.5" y="16" width="3" height="11" rx="0.8" fill={accent} />
          <rect x="25.5" y="16" width="3" height="11" rx="0.8" fill="white" fillOpacity="0.85" />
          <rect x="8.5" y="28.5" width="23" height="2.4" rx="1" fill="white" />
        </>
      )}
    </svg>
  );
}
