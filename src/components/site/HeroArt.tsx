// Decorative illustration drawn in code, so there's no photo, no stock license and no image metadata.
export function HeroArt() {
  return (
    <svg viewBox="0 0 480 360" className="h-auto w-full" aria-hidden="true" focusable="false">
      <rect width="480" height="360" rx="12" className="fill-surface" />
      <g className="stroke-border" strokeWidth="1">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={40 * (i + 1)} y1="0" x2={40 * (i + 1)} y2="360" />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={40 * (i + 1)} x2="480" y2={40 * (i + 1)} />
        ))}
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" className="stroke-primary" strokeWidth="22">
        <path d="M40 120 H200 Q240 120 240 160 V260 Q240 300 280 300 H440" />
      </g>
      <g fill="none" strokeLinecap="round" className="stroke-foreground" strokeWidth="8">
        <path d="M40 120 H200 Q240 120 240 160 V260 Q240 300 280 300 H440" strokeDasharray="2 38" />
      </g>
      <g className="fill-foreground">
        <rect x="190" y="100" width="24" height="40" rx="4" />
        <rect x="320" y="280" width="24" height="40" rx="4" />
      </g>
      <g transform="translate(300 70) rotate(35)">
        <rect x="-10" y="0" width="20" height="150" rx="10" className="fill-foreground" />
        <path d="M-34 -30 a34 34 0 1 0 68 0 l-14 0 l0 22 l-40 0 l0 -22 z" className="fill-foreground" />
      </g>
      <circle cx="240" cy="210" r="10" className="fill-emergency" />
    </svg>
  );
}
