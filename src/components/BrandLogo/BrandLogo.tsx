import './BrandLogo.css';

export interface BrandLogoProps {
  size?: 'md' | 'lg';
  tone?: 'dark' | 'light';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Reusable VANTA brand mark combining concentric perception rings,
 * optical alignment ticks, and a Venom Green central focal point.
 */
export function BrandLogo({
  size = 'lg',
  tone = 'dark',
  showWordmark = true,
  className = '',
}: BrandLogoProps) {
  return (
    <div
      className={`vanta-brand vanta-brand--${size} vanta-brand--${tone} ${className}`.trim()}
      aria-label="VANTA"
    >
      <svg
        className="vanta-brand__mark"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer subtle calibration ring */}
        <circle
          cx="24"
          cy="24"
          r="20.5"
          className="vanta-brand__ring-outer"
          strokeWidth="1.5"
          strokeDasharray="24 6 4 6"
        />

        {/* Precision optical aperture arcs */}
        <path
          d="M9.5 17.2A16 16 0 0 1 30.8 9.5"
          className="vanta-brand__arc-accent"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
        <path
          d="M38.5 30.8A16 16 0 0 1 17.2 38.5"
          className="vanta-brand__ring-inner"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Cardinal alignment ticks */}
        <line x1="24" y1="2" x2="24" y2="6.5" className="vanta-brand__tick" strokeWidth="1.75" strokeLinecap="round" />
        <line x1="24" y1="41.5" x2="24" y2="46" className="vanta-brand__tick" strokeWidth="1.75" strokeLinecap="round" />
        <line x1="2" y1="24" x2="6.5" y2="24" className="vanta-brand__tick" strokeWidth="1.75" strokeLinecap="round" />
        <line x1="41.5" y1="24" x2="46" y2="24" className="vanta-brand__tick" strokeWidth="1.75" strokeLinecap="round" />

        {/* Central sensory focal point */}
        <circle cx="24" cy="24" r="8.5" className="vanta-brand__ring-focus" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="3.75" className="vanta-brand__focal-dot" />
      </svg>

      {showWordmark && (
        <span className="vanta-brand__wordmark">VANTA</span>
      )}
    </div>
  );
}
