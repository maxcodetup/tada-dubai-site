import { useId } from "react";

// Slash-cut wordmark drawn as live text + SVG so colours swap per background.
// The "!" is yellow; on white it gets a thin ink outline (per brand rules).

// 4-point sparkle star (replaces the old "!"): yellow fill, ink outline.
export function StarPath({ cx, cy, r, k = 0.2 }: { cx: number; cy: number; r: number; k?: number }) {
  const o = r * k;
  const d = `M${cx} ${cy - r} Q${cx + o} ${cy - o} ${cx + r} ${cy} Q${cx + o} ${cy + o} ${cx} ${cy + r} Q${cx - o} ${cy + o} ${cx - r} ${cy} Q${cx - o} ${cy - o} ${cx} ${cy - r}Z`;
  return d;
}

export function Wordmark({ on = "blue", className = "" }: { on?: "blue" | "white" | "ink"; bg?: string; className?: string }) {
  const id = useId().replace(/:/g, "");
  const letters = on === "white" ? "#1F3FBF" : "#FFFFFF";
  return (
    <svg viewBox="0 0 150 76" role="img" aria-label="Tada" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* True transparent slash cut: works over any background, including video */}
        <mask id={`cut-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="150" height="76">
          <rect width="150" height="76" fill="#fff" />
          <polygon points="0,44 124,37 124,43 0,50" fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#cut-${id})`} fontFamily="var(--f-display), system-ui, sans-serif" fontWeight={900} fontSize="64" letterSpacing="-3">
        <text x="2" y="64" fill={letters}>tada</text>
      </g>
      <path d={StarPath({ cx: 128, cy: 23, r: 18, k: 0.22 })} fill="#FEEE00" stroke={on === "white" ? "#1A1F36" : "#FFFFFF"} strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

export function IconMark({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Tada icon" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="14" fill="#1F3FBF" />
      <text x="5" y="55" fontFamily="var(--f-display), system-ui, sans-serif" fontWeight={800} fontSize="80" fill="#fff">a</text>
      <path d={StarPath({ cx: 50, cy: 20, r: 11, k: 0.22 })} fill="#FEEE00" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}
