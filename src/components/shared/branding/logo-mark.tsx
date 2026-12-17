interface LogoMarkProps {
  size?: number;
  animated?: boolean;
  inverse?: boolean;
}

export function LogoMark({ size = 38, animated = false, inverse = false }: LogoMarkProps) {
  const markColor = inverse ? "var(--sidebar-foreground)" : "url(#scan-gradient)";
  const accentColor = inverse ? "var(--sidebar-foreground)" : "var(--primary-bright)";

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" className="shrink-0">
      <defs>
        <linearGradient id="scan-gradient" x1="8" y1="8" x2="40" y2="40">
          <stop stopColor={inverse ? "var(--sidebar-foreground)" : "var(--primary-bright)"} />
          <stop offset="1" stopColor={inverse ? "var(--sidebar-foreground)" : "var(--primary)"} />
        </linearGradient>

        <filter id="scan-glow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path d="M17 6H12C8.686 6 6 8.686 6 12V17" stroke={markColor} strokeWidth="3" strokeLinecap="round" />

      <path d="M31 6H36C39.314 6 42 8.686 42 12V17" stroke={markColor} strokeWidth="3" strokeLinecap="round" />

      <path d="M42 31V36C42 39.314 39.314 42 36 42H31" stroke={markColor} strokeWidth="3" strokeLinecap="round" />

      <path d="M17 42H12C8.686 42 6 39.314 6 36V31" stroke={markColor} strokeWidth="3" strokeLinecap="round" />

      <path d="M24 13L34 19V29L24 35L14 29V19L24 13Z" fill={inverse ? "var(--sidebar-foreground)" : "rgb(var(--primary-rgb)/0.12)"} fillOpacity={inverse ? 0.12 : undefined} stroke={markColor} strokeWidth="1.8" />

      <path d="M13 24H35" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" filter="url(#scan-glow)" className={animated ? "animate-pulse" : undefined} />

      <circle cx="24" cy="24" r="3.5" fill={accentColor} filter="url(#scan-glow)" />
    </svg>
  );
}
