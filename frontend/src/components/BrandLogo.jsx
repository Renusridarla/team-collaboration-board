export default function BrandLogo({ size = 'md', showWordmark = false, className = '' }) {
  const iconSizes = {
    sm: 30,
    md: 36,
    lg: 44,
  };

  const svgSize = iconSizes[size] || iconSizes.md;

  return (
    <div className={`inline-flex items-center gap-3 ${className}`} aria-label="Team Board Logo">
      <svg
        width={svgSize}
        height={svgSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="tbRibbonTop" x1="4" y1="6" x2="36" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="tbRibbonMid" x1="4" y1="15" x2="36" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="tbRibbonBot" x1="8" y1="24" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>
        </defs>

        {/* Top dynamic ribbon bar */}
        <path
          d="M8 12.5C8 9.46243 10.4624 7 13.5 7H32C33.6569 7 35 8.34315 35 10C35 11.6569 33.6569 13 32 13H15.5C14.1193 13 13 14.1193 13 15.5V16H8V12.5Z"
          fill="url(#tbRibbonTop)"
        />
        {/* Middle interlocking S-wave board ribbon */}
        <path
          d="M6 20C6 18.3431 7.34315 17 9 17H28.5C31.5376 17 34 19.4624 34 22.5V23.5C34 25.1569 32.6569 26.5 31 26.5H27.5V23C27.5 22.1716 26.8284 21.5 26 21.5H9C7.34315 21.5 6 20.8284 6 20Z"
          fill="url(#tbRibbonMid)"
        />
        {/* Bottom supporting ribbon */}
        <path
          d="M8 30C8 28.3431 9.34315 27 11 27H25.5C27.1569 27 28.5 28.3431 28.5 30C28.5 31.6569 27.1569 33 25.5 33H11C9.34315 33 8 31.6569 8 30Z"
          fill="url(#tbRibbonBot)"
        />
        {/* Collaboration pulse accent dot */}
        <circle cx="32.5" cy="30" r="2.75" fill="#FDE047" />
      </svg>

      {showWordmark && (
        <div className="leading-none text-left">
          <div className="text-sm font-bold tracking-[0.16em] uppercase text-main">
            TEAM BOARD
          </div>
          <div className="mt-1 text-[10px] font-medium tracking-[0.12em] uppercase text-muted">
            Collaborate With Ease
          </div>
        </div>
      )}
    </div>
  );
}
