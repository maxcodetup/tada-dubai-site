// Isometric figures in the Tada palette: blue walls, yellow roof/spark, ink outlines, soft-blue ground.
const B = "#1F3FBF", Y = "#FEEE00", I = "#1A1F36", S = "#E7EBF8", BD = "#16308F", BL = "#3A5BD9";
const stroke = { stroke: I, strokeWidth: 2.5, strokeLinejoin: "round" as const };

function Ground() {
  return <polygon points="100,150 180,110 100,70 20,110" fill={S} {...stroke} />;
}

function Box({ x, y, w, h, d, top = Y, left = B, right = BD }: { x: number; y: number; w: number; h: number; d: number; top?: string; left?: string; right?: string }) {
  // isometric box anchored at bottom-front vertex (x,y)
  const dx = w * 0.866, dy = w * 0.5, ex = d * 0.866, ey = d * 0.5;
  return (
    <g>
      <polygon points={`${x},${y} ${x - dx},${y - dy} ${x - dx},${y - dy - h} ${x},${y - h}`} fill={left} {...stroke} />
      <polygon points={`${x},${y} ${x + ex},${y - ey} ${x + ex},${y - ey - h} ${x},${y - h}`} fill={right} {...stroke} />
      <polygon points={`${x},${y - h} ${x - dx},${y - dy - h} ${x - dx + ex},${y - dy - ey - h} ${x + ex},${y - ey - h}`} fill={top} {...stroke} />
    </g>
  );
}

export function FigPod({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden="true">
      <Ground />
      <Box x={100} y={118} w={46} h={44} d={46} />
      <rect x="86" y="92" width="14" height="22" fill={Y} {...stroke} transform="skewY(30) translate(0,-50)" />
      <path d="M142 62 l6 -12 l6 12 l-12 0z" fill={Y} {...stroke} />
    </svg>
  );
}
export function FigTech({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden="true">
      <Ground />
      <Box x={100} y={115} w={30} h={10} d={50} left={BL} />
      <Box x={100} y={95} w={30} h={10} d={50} left={BL} />
      <Box x={100} y={75} w={30} h={10} d={50} />
      <circle cx="140" cy="48" r="9" fill={Y} {...stroke} />
      <path d="M60 52 q10 -14 20 0 M52 44 q18 -24 36 0" fill="none" stroke={I} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
export function FigPrep({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden="true">
      <Ground />
      <Box x={90} y={120} w={56} h={52} d={60} />
      <Box x={150} y={112} w={18} h={24} d={18} top={S} left={BL} />
      <path d="M148 70 q-6 -14 4 -22 q2 12 10 14 q-2 8 -14 8z" fill={Y} {...stroke} />
    </svg>
  );
}
export function FigRider({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden="true">
      <Ground />
      <circle cx="68" cy="118" r="15" fill="#fff" {...stroke} />
      <circle cx="132" cy="102" r="15" fill="#fff" {...stroke} />
      <path d="M68 118 L98 108 L132 102 M98 108 L104 84" fill="none" stroke={I} strokeWidth="4" strokeLinecap="round" />
      <polygon points="96,84 122,70 138,78 112,92" fill={Y} {...stroke} />
      <circle cx="104" cy="66" r="7" fill={B} {...stroke} />
    </svg>
  );
}
export function FigTower({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden="true">
      <Ground />
      <Box x={100} y={125} w={30} h={110} d={30} top={BL} />
      <rect x="92" y="108" width="12" height="16" fill={Y} {...stroke} />
    </svg>
  );
}

const figs = { pod: FigPod, tech: FigTech, prep: FigPrep, rider: FigRider };
export function Fig({ name, className }: { name: keyof typeof figs; className?: string }) {
  const C = figs[name];
  return <C className={className} />;
}

// The "whole machine" strip: prep kitchen -> van -> pod -> rider -> tower
export function HeroMachine({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-end justify-center gap-0 ${className}`} aria-hidden="true">
      <FigPrep className="w-1/5" />
      <svg viewBox="0 0 200 180" className="w-1/5">
        <Ground />
        <Box x={100} y={118} w={54} h={28} d={34} />
        <circle cx="76" cy="116" r="8" fill={I} />
        <circle cx="112" cy="132" r="8" fill={I} />
      </svg>
      <FigPod className="w-1/5" />
      <FigRider className="w-1/5" />
      <FigTower className="w-1/5" />
    </div>
  );
}
