/**
 * Reusable ocean-themed SVG decorations.
 * All accept className for sizing/positioning. Pure SVG, no client logic needed.
 */

export function WaveDivider({
  className = "",
  flip = false,
  variant = "soft",
}: {
  className?: string;
  flip?: boolean;
  variant?: "soft" | "bold";
}) {
  const isBold = variant === "bold";
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block w-full ${className}`}
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
    >
      <defs>
        <linearGradient id={`wd-${variant}-1`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity={isBold ? 0.22 : 0.12} />
          <stop offset="50%" stopColor="#2DD4BF" stopOpacity={isBold ? 0.28 : 0.16} />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity={isBold ? 0.22 : 0.12} />
        </linearGradient>
        <linearGradient id={`wd-${variant}-2`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity={isBold ? 0.16 : 0.08} />
          <stop offset="100%" stopColor="#7DD3FC" stopOpacity={isBold ? 0.16 : 0.08} />
        </linearGradient>
      </defs>
      <path
        d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z"
        fill={`url(#wd-${variant}-1)`}
      />
      <path
        d="M0,80 C240,40 480,110 720,80 C960,50 1200,100 1440,80 L1440,120 L0,120 Z"
        fill={`url(#wd-${variant}-2)`}
      />
    </svg>
  );
}

/** Tiled foreground wave silhouette. Sits at the very bottom of a section */
export function WaveSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={`block w-full ${className}`}
    >
      <path
        d="M0,30 Q120,0 240,30 T480,30 T720,30 T960,30 T1200,30 T1440,30 L1440,60 L0,60 Z"
        fill="rgba(56,189,248,0.10)"
      />
      <path
        d="M0,40 Q120,20 240,40 T480,40 T720,40 T960,40 T1200,40 T1440,40 L1440,60 L0,60 Z"
        fill="rgba(45,212,191,0.10)"
      />
    </svg>
  );
}

/** Kelp silhouette. Drawn from bottom up, sways via CSS */
export function Kelp({
  className = "",
  variant = "a",
  delay = 0,
}: {
  className?: string;
  variant?: "a" | "b" | "c";
  delay?: number;
}) {
  const paths: Record<string, string> = {
    a: "M30 200 C 22 160 38 130 30 100 C 22 70 38 40 30 0",
    b: "M30 200 C 40 160 20 130 36 100 C 14 70 38 40 28 0",
    c: "M30 200 C 26 170 34 140 26 110 C 38 80 22 50 32 0",
  };
  const dur = 7 + (variant === "b" ? 1.5 : variant === "c" ? -1 : 0);
  return (
    <svg
      aria-hidden
      viewBox="0 0 60 200"
      preserveAspectRatio="none"
      className={className}
      style={{ animation: `kelp-sway ${dur}s ease-in-out infinite ${delay}s` }}
    >
      <defs>
        <linearGradient id={`kelp-${variant}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <path
        d={paths[variant]}
        stroke={`url(#kelp-${variant})`}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={paths[variant]}
        stroke={`url(#kelp-${variant})`}
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
        opacity="0.18"
        filter="blur(1px)"
      />
    </svg>
  );
}

/** Jellyfish: simple bell + tentacles */
export function Jellyfish({
  className = "",
  size = 80,
  delay = 0,
  duration = 9,
}: {
  className?: string;
  size?: number;
  delay?: number;
  duration?: number;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 140"
      width={size}
      height={(size * 140) / 100}
      className={className}
      style={{ animation: `jellyfish-drift ${duration}s ease-in-out infinite ${delay}s` }}
    >
      <defs>
        <radialGradient id="jelly-bell" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.7" />
          <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.0" />
        </radialGradient>
        <linearGradient id="jelly-tent" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* bell */}
      <path d="M10 50 Q50 -10 90 50 Q90 60 80 60 L20 60 Q10 60 10 50 Z" fill="url(#jelly-bell)" />
      {/* inner highlight */}
      <ellipse cx="50" cy="38" rx="22" ry="10" fill="rgba(255,255,255,0.18)" />
      {/* tentacles */}
      <path d="M22 60 Q18 90 26 130" stroke="url(#jelly-tent)" strokeWidth="1.5" fill="none" />
      <path d="M38 60 Q34 95 42 135" stroke="url(#jelly-tent)" strokeWidth="1.5" fill="none" />
      <path d="M50 60 Q50 100 50 138" stroke="url(#jelly-tent)" strokeWidth="1.5" fill="none" />
      <path d="M62 60 Q66 95 58 135" stroke="url(#jelly-tent)" strokeWidth="1.5" fill="none" />
      <path d="M78 60 Q82 90 74 130" stroke="url(#jelly-tent)" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

/** Compass rose: slowly rotating cardinal points */
export function Compass({ className = "", size = 64 }: { className?: string; size?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
    >
      <defs>
        <linearGradient id="comp-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="42" stroke="rgba(56,189,248,0.4)" strokeWidth="1" fill="none" />
      <circle cx="50" cy="50" r="32" stroke="rgba(56,189,248,0.2)" strokeWidth="1" fill="none" strokeDasharray="2 4" />
      <g style={{ animation: "slow-spin 60s linear infinite", transformOrigin: "50px 50px" }}>
        {/* points */}
        <path d="M50 8 L54 50 L50 54 L46 50 Z" fill="url(#comp-gold)" />
        <path d="M50 92 L54 50 L50 46 L46 50 Z" fill="rgba(56,189,248,0.5)" />
        <path d="M8 50 L50 54 L54 50 L50 46 Z" fill="rgba(56,189,248,0.5)" />
        <path d="M92 50 L50 46 L46 50 L50 54 Z" fill="rgba(56,189,248,0.5)" />
      </g>
      <circle cx="50" cy="50" r="3" fill="#7DD3FC" />
      <text x="50" y="14" textAnchor="middle" fill="#7DD3FC" fontSize="8" fontFamily="monospace">N</text>
    </svg>
  );
}

/** Anchor: used for Contact section */
export function Anchor({ className = "", size = 72 }: { className?: string; size?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 120"
      width={size}
      height={(size * 120) / 100}
      className={className}
    >
      <defs>
        <linearGradient id="anchor-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
      </defs>
      <g stroke="url(#anchor-grad)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="50" cy="20" r="8" />
        <line x1="50" y1="28" x2="50" y2="92" />
        <line x1="34" y1="40" x2="66" y2="40" />
        <path d="M22 70 Q22 96 50 96 Q78 96 78 70" />
        <line x1="22" y1="70" x2="14" y2="62" />
        <line x1="78" y1="70" x2="86" y2="62" />
      </g>
    </svg>
  );
}

/** Decorative sparkline: trending depth chart */
export function Sparkline({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 60"
      preserveAspectRatio="none"
      className={className}
    >
      <defs>
        <linearGradient id="spk-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="spk-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
      </defs>
      <path d="M0 45 L20 38 L40 42 L60 30 L80 34 L100 22 L120 28 L140 18 L160 22 L180 12 L200 16 L200 60 L0 60 Z" fill="url(#spk-fill)" />
      <path d="M0 45 L20 38 L40 42 L60 30 L80 34 L100 22 L120 28 L140 18 L160 22 L180 12 L200 16" stroke="url(#spk-line)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Connector: the curving SVG arrow that links zigzag timeline cards */
export function ZigzagConnector({
  side,
  className = "",
}: {
  side: "right-to-left" | "left-to-right";
  className?: string;
}) {
  // Path: starts at top edge of one card, curves to the top edge of the next on the other side.
  const d =
    side === "right-to-left"
      ? "M 95 5 Q 95 50 50 50 Q 5 50 5 95"
      : "M 5 5 Q 5 50 50 50 Q 95 50 95 95";
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={className}
    >
      <defs>
        <linearGradient id={`zz-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <path
        d={d}
        stroke={`url(#zz-${side})`}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
    </svg>
  );
}

/** Coral cluster: bottom-of-section decoration */
export function Coral({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 100"
      preserveAspectRatio="none"
      className={className}
    >
      <defs>
        <linearGradient id="coral-grad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <g fill="url(#coral-grad)">
        <path d="M20 100 L20 70 Q24 60 28 70 L28 100 Z" />
        <path d="M40 100 L40 50 Q46 38 52 50 L52 100 Z" />
        <path d="M62 100 L62 60 Q66 52 70 60 L70 100 Z" />
        <path d="M88 100 L88 40 Q96 26 104 40 L104 100 Z" />
        <path d="M118 100 L118 55 Q124 46 130 55 L130 100 Z" />
        <path d="M140 100 L140 70 Q144 62 148 70 L148 100 Z" />
        <path d="M160 100 L160 48 Q168 36 176 48 L176 100 Z" />
        <path d="M184 100 L184 65 Q188 56 192 65 L192 100 Z" />
      </g>
    </svg>
  );
}

/** Fish silhouette: small accent */
export function Fish({ className = "", size = 36 }: { className?: string; size?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 60 30"
      width={size}
      height={(size * 30) / 60}
      className={className}
    >
      <path
        d="M0 15 Q8 5 22 15 Q8 25 0 15 Z M22 15 Q35 5 50 15 Q35 25 22 15 Z M48 8 L60 0 L58 15 L60 30 L48 22 Z"
        fill="rgba(125,211,252,0.5)"
      />
    </svg>
  );
}
