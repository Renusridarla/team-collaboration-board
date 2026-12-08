export default function BrandLogo({ size = 'md', className = '' }) {
  const sizeClasses = {
    sm: 'h-9 w-9 rounded-xl',
    md: 'h-11 w-11 rounded-xl',
    lg: 'h-14 w-14 rounded-2xl',
  };

  const iconSizes = {
    sm: 20,
    md: 24,
    lg: 30,
  };

  const boxClass = sizeClasses[size] || sizeClasses.md;
  const svgSize = iconSizes[size] || iconSizes.md;

  return (
    <div
      className={`inline-flex items-center justify-center bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-600 ring-1 ring-amber-200/50 shadow-md shadow-orange-600/20 ${boxClass} ${className}`}
      aria-label="Team Board Logo"
    >
      <svg
        width={svgSize}
        height={svgSize}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Board Header Bar */}
        <rect x="4" y="4.5" width="20" height="4" rx="1.5" fill="#1C1917" />
        {/* Left Kanban Column */}
        <rect x="4" y="10.5" width="5.5" height="13" rx="1.75" fill="#1C1917" />
        {/* Middle Column (split cards) */}
        <rect x="11.25" y="10.5" width="5.5" height="7" rx="1.75" fill="#1C1917" />
        <rect x="11.25" y="19" width="5.5" height="4.5" rx="1.5" fill="#1C1917" fillOpacity="0.65" />
        {/* Right Column + Team Node */}
        <rect x="18.5" y="10.5" width="5.5" height="9.5" rx="1.75" fill="#1C1917" />
        <circle cx="21.25" cy="22" r="2" fill="#1C1917" fillOpacity="0.8" />
      </svg>
    </div>
  );
}
