import type { ReactNode } from 'react';

// Hand-made SVG artwork for the six coaching paths: dark panel, gold and burgundy line work,
// one motif per path, the path's icon on a gold medallion. Vector, so it stays crisp at any size.

const GOLD = '#c9a24a';
const BURG = '#8f1d3a';

const motifs: ((id: string) => ReactNode)[] = [
  // 0 Life: balance — concentric rings over a sunrise horizon
  () => (
    <g fill="none">
      {[34, 58, 82, 106].map((r, i) => <circle key={r} cx="200" cy="112" r={r} stroke={GOLD} strokeOpacity={0.5 - i * 0.1} strokeWidth="1.5" />)}
      <path d="M0 170 Q200 120 400 170" stroke={BURG} strokeWidth="3" strokeOpacity="0.9" />
      <path d="M0 186 Q200 140 400 186" stroke={GOLD} strokeWidth="1.5" strokeOpacity="0.35" />
    </g>
  ),
  // 1 Business: growth — rising bars and a trend line
  () => (
    <g>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={40 + i * 48} y={190 - (24 + i * 18)} width="26" height={24 + i * 18} rx="3"
          fill={i === 6 ? GOLD : BURG} fillOpacity={i === 6 ? 0.55 : 0.18 + i * 0.07} />
      ))}
      <polyline points="52,160 100,150 148,138 196,118 244,104 292,80 340,52" fill="none" stroke={GOLD} strokeWidth="2.5" strokeOpacity="0.8" />
    </g>
  ),
  // 2 Relationship: connection — two overlapping circles and a thread
  () => (
    <g fill="none">
      <circle cx="160" cy="112" r="74" stroke={GOLD} strokeWidth="2" strokeOpacity="0.55" />
      <circle cx="240" cy="112" r="74" stroke={BURG} strokeWidth="3" strokeOpacity="0.85" />
      <path d="M20 200 C120 150 280 230 380 170" stroke={GOLD} strokeWidth="1.5" strokeOpacity="0.35" strokeDasharray="4 6" />
    </g>
  ),
  // 3 Mental: clarity — calm waves settling into a straight line
  () => (
    <g fill="none">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M0 ${60 + i * 28} C80 ${60 + i * 28 - (24 - i * 5)} 120 ${60 + i * 28 + (24 - i * 5)} 200 ${60 + i * 28} S320 ${60 + i * 28 - (24 - i * 5)} 400 ${60 + i * 28}`}
          stroke={i === 2 ? BURG : GOLD} strokeWidth={i === 2 ? 3 : 1.5} strokeOpacity={i === 2 ? 0.85 : 0.4} />
      ))}
    </g>
  ),
  // 4 Physical: energy — a heartbeat line across a grid
  () => (
    <g fill="none">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={i * 57} y1="0" x2={i * 57} y2="224" stroke={GOLD} strokeOpacity="0.08" />)}
      {[0, 1, 2, 3].map((i) => <line key={i} x1="0" y1={i * 64 + 16} x2="400" y2={i * 64 + 16} stroke={GOLD} strokeOpacity="0.08" />)}
      <polyline points="0,130 110,130 135,130 150,70 170,190 190,95 205,130 290,130 305,112 318,130 400,130" stroke={BURG} strokeWidth="3.5" strokeOpacity="0.9" strokeLinejoin="round" />
      <polyline points="0,138 400,138" stroke={GOLD} strokeOpacity="0.25" />
    </g>
  ),
  // 5 Spiritual: purpose — rays from a single point of light
  () => (
    <g>
      {Array.from({ length: 18 }, (_, i) => {
        const a = (Math.PI * i) / 17;
        return <line key={i} x1="200" y1="190" x2={200 - Math.cos(a) * 230} y2={190 - Math.sin(a) * 230} stroke={i % 2 ? GOLD : BURG} strokeOpacity={i % 2 ? 0.3 : 0.45} strokeWidth={i % 2 ? 1 : 2} />;
      })}
      <circle cx="200" cy="190" r="22" fill={GOLD} fillOpacity="0.25" />
    </g>
  ),
];

const PathArt = ({ index, icon, label }: { index: number; icon: ReactNode; label: string }) => {
  const id = `path-art-${index}`;
  return (
    <div className="relative aspect-[16/9] overflow-hidden" role="img" aria-label={`${label} illustration`}>
      <svg viewBox="0 0 400 224" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1b1d22" />
            <stop offset="1" stopColor="#0c0d10" />
          </linearGradient>
          <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.6">
            <stop offset="0" stopColor={GOLD} stopOpacity="0.22" />
            <stop offset="1" stopColor={GOLD} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="224" fill={`url(#${id}-bg)`} />
        <rect width="400" height="224" fill={`url(#${id}-glow)`} />
        {motifs[index % motifs.length](id)}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-[var(--gold)] text-black flex items-center justify-center shadow-[0_0_0_6px_rgba(201,162,74,.18),0_10px_30px_rgba(0,0,0,.5)] transition-transform duration-500 group-hover:scale-110 [&>svg]:w-7 [&>svg]:h-7">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default PathArt;
