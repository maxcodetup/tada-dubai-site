// Original Tada food illustrations (brand palette + ink outlines). Placeholder art until real photography is shot.
const I = "#1A1F36", B = "#1F3FBF", Y = "#FEEE00", S = "#E7EBF8";
const CREAM = "#FFF3D6", ORANGE = "#F29A2E", GREEN = "#3FA34D", BROWN = "#8A4B2A", RED = "#E2483D", PINK = "#E8877A";
const st = { stroke: I, strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

function Steam({ x = 100 }: { x?: number }) {
  return (
    <g fill="none" stroke={I} strokeWidth={2.5} strokeLinecap="round" opacity=".55">
      <path d={`M${x - 18} 40 q-6 -8 0 -16 q6 -8 0 -16`} />
      <path d={`M${x} 36 q-6 -8 0 -16 q6 -8 0 -16`} />
      <path d={`M${x + 18} 40 q-6 -8 0 -16 q6 -8 0 -16`} />
    </g>
  );
}

export function FoodBowl({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <ellipse cx="100" cy="132" rx="62" ry="9" fill={S} {...st} />
      <Steam />
      {/* contents */}
      <ellipse cx="100" cy="76" rx="62" ry="18" fill={CREAM} {...st} />
      <path d="M52 76 q12 -22 30 -12 q-8 14 -30 12z" fill={GREEN} {...st} />
      <path d="M118 64 q22 -8 30 12 q-22 6 -30 -12z" fill={ORANGE} {...st} />
      <circle cx="100" cy="68" r="9" fill={Y} {...st} />
      <circle cx="100" cy="68" r="3.5" fill={ORANGE} stroke="none" />
      <rect x="76" y="62" width="14" height="9" rx="3" fill={BROWN} {...st} />
      <rect x="112" y="72" width="14" height="9" rx="3" fill={BROWN} {...st} />
      <circle cx="136" cy="70" r="4" fill={RED} {...st} />
      {/* bowl */}
      <path d="M38 78 Q40 128 100 128 Q160 128 162 78 Q100 98 38 78Z" fill={B} {...st} />
      <path d="M62 100 Q100 112 138 100" fill="none" stroke={Y} strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}

export function FoodShawarma({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <ellipse cx="100" cy="134" rx="58" ry="8" fill={S} {...st} />
      <g transform="rotate(-18 100 80)">
        {/* filling */}
        <path d="M70 40 q8 -16 18 -6 q8 -14 20 -2 q12 -10 18 6z" fill={BROWN} {...st} />
        <path d="M76 38 q6 -12 14 -4 M110 34 q10 -8 16 4" fill="none" stroke={GREEN} strokeWidth={5} strokeLinecap="round" />
        <circle cx="100" cy="36" r="4" fill={RED} {...st} />
        {/* wrap */}
        <path d="M64 42 L136 42 L124 124 Q100 134 76 124Z" fill={CREAM} {...st} />
        {/* foil sleeve */}
        <path d="M70 88 L130 88 L124 124 Q100 134 76 124Z" fill={Y} {...st} />
        <path d="M84 96 v22 M100 96 v26 M116 96 v22" stroke={I} strokeWidth={2} opacity=".35" strokeLinecap="round" />
        <path d="M76 60 Q100 72 124 56" fill="none" stroke={ORANGE} strokeWidth={3} strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function FoodBiryani({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <ellipse cx="100" cy="128" rx="74" ry="12" fill={S} {...st} />
      <Steam />
      {/* rice mound */}
      <path d="M42 108 Q48 52 100 46 Q152 52 158 108 Q100 124 42 108Z" fill={ORANGE} {...st} />
      <g fill={Y} stroke={I} strokeWidth={1.5}>
        {[[70, 84], [88, 70], [108, 76], [126, 90], [96, 96], [60, 100], [140, 102], [116, 62]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="7" ry="2.8" transform={`rotate(${i * 25 - 40} ${x} ${y})`} />
        ))}
      </g>
      <rect x="78" y="56" width="16" height="12" rx="4" fill={BROWN} {...st} />
      <rect x="116" y="82" width="16" height="12" rx="4" fill={BROWN} {...st} />
      <ellipse cx="62" cy="106" rx="14" ry="9" fill={CREAM} {...st} />
      <circle cx="62" cy="106" r="4.5" fill={Y} {...st} />
      <path d="M96 40 q10 -14 22 -6 q-6 12 -22 6z" fill={GREEN} {...st} />
      <path d="M36 112 Q100 134 164 112" fill="none" stroke={B} strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
}

export function FoodBeef({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <ellipse cx="100" cy="82" rx="82" ry="40" fill="#fff" {...st} />
      <ellipse cx="100" cy="82" rx="62" ry="28" fill={S} {...st} />
      {/* sliced beef */}
      {[[68, 74], [92, 66], [116, 72]].map(([x, y], i) => (
        <g key={i} transform={`rotate(${-14 + i * 8} ${x} ${y})`}>
          <rect x={x - 18} y={y - 14} width="36" height="30" rx="12" fill={BROWN} {...st} />
          <rect x={x - 11} y={y - 7} width="22" height="16" rx="8" fill={PINK} stroke="none" />
          <path d={`M${x - 10} ${y - 12} v26 M${x + 2} ${y - 12} v26`} stroke={I} strokeWidth={1.8} opacity=".35" />
        </g>
      ))}
      <rect x="92" y="88" width="20" height="12" rx="3" fill={Y} {...st} />
      <path d="M126 92 q14 -14 28 -4 q-10 14 -28 4z" fill={GREEN} {...st} />
      <circle cx="66" cy="98" r="5" fill={RED} {...st} />
      <Steam x={100} />
    </svg>
  );
}
