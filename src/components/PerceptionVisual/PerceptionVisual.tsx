import './PerceptionVisual.css';

/**
 * Subtle precision optical-perception reticle representing visual focus,
 * spatial calibration, and sensory response telemetry.
 */
export function PerceptionVisual() {
  return (
    <div className="perception-visual" aria-hidden="true">
      <svg
        className="perception-visual__svg"
        viewBox="0 0 640 640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="vanta-radar-sweep-grad"
            x1="184.8"
            y1="133.9"
            x2="320"
            y2="90"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#A8D936" stopOpacity="0" />
            <stop offset="100%" stopColor="#A8D936" stopOpacity="0.11" />
          </linearGradient>
        </defs>

        {/* Crosshair axes */}
        <line x1="320" y1="24" x2="320" y2="616" className="perception-visual__axis" strokeWidth="1" />
        <line x1="24" y1="320" x2="616" y2="320" className="perception-visual__axis" strokeWidth="1" />
        <line x1="110" y1="110" x2="530" y2="530" className="perception-visual__axis-diagonal" strokeWidth="1" />
        <line x1="530" y1="110" x2="110" y2="530" className="perception-visual__axis-diagonal" strokeWidth="1" />

        {/* Concentric sensory field rings */}
        <circle cx="320" cy="320" r="286" className="perception-visual__ring-faint" strokeWidth="1" strokeDasharray="3 9" />
        <circle cx="320" cy="320" r="230" className="perception-visual__ring" strokeWidth="1.25" />
        <circle cx="320" cy="320" r="172" className="perception-visual__ring-faint" strokeWidth="1" strokeDasharray="16 10" />
        <circle cx="320" cy="320" r="116" className="perception-visual__ring" strokeWidth="1.25" />
        <circle cx="320" cy="320" r="58" className="perception-visual__ring-accent-soft" strokeWidth="1.25" />

        {/* Calibrated Venom Green perception arcs */}
        <path
          d="M 157 157 A 230 230 0 0 1 320 90"
          className="perception-visual__arc-accent"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 483 483 A 230 230 0 0 1 320 550"
          className="perception-visual__arc-accent-muted"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 402 238 A 116 116 0 0 1 436 320"
          className="perception-visual__arc-accent"
          strokeWidth="2.25"
          strokeLinecap="round"
        />

        {/* Cardinal calibration ticks */}
        <line x1="320" y1="74" x2="320" y2="106" className="perception-visual__tick-accent" strokeWidth="2" />
        <line x1="320" y1="534" x2="320" y2="566" className="perception-visual__tick" strokeWidth="1.5" />
        <line x1="74" y1="320" x2="106" y2="320" className="perception-visual__tick" strokeWidth="1.5" />
        <line x1="534" y1="320" x2="566" y2="320" className="perception-visual__tick-accent" strokeWidth="2" />

        {/* Peripheral target markers */}
        <circle cx="483" cy="157" r="4" className="perception-visual__node" />
        <circle cx="157" cy="483" r="4" className="perception-visual__node" />
        <circle cx="436" cy="320" r="4.5" className="perception-visual__node-accent" />

        {/* Subtle confined radar sweep */}
        <g className="perception-visual__sweep">
          <path
            d="M 320 320 L 184.8 133.9 A 230 230 0 0 1 320 90 Z"
            fill="url(#vanta-radar-sweep-grad)"
          />
          <line
            x1="320"
            y1="320"
            x2="320"
            y2="90"
            className="perception-visual__sweep-arm"
            strokeWidth="1.25"
          />
        </g>

        {/* Central focus reticle */}
        <circle cx="320" cy="320" r="14" className="perception-visual__reticle-ring" strokeWidth="1.5" />
        <circle cx="320" cy="320" r="4.5" className="perception-visual__node-accent" />
      </svg>
    </div>
  );
}
