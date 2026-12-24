import { useId } from "react";

// Slash-cut wordmark drawn as live text + SVG so colours swap per background.
// The "!" is yellow; on white it gets a thin ink outline (per brand rules).

export function Wordmark({ on = "blue", className = "" }: { on?: "blue" | "white" | "ink"; bg?: string; className?: string }) {
  const id = useId().replace(/:/g, "");
  const letters = on === "white" ? "#1F3FBF" : "#FFFFFF";
  const bangStroke = on === "white" ? "#1A1F36" : "none";
  return (
    <svg viewBox="0 0 220 72" role="img" aria-label="Tada" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* True transparent slash cut: works over any background, including video */}
        <mask id={`cut-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="220" height="72">
          <rect width="220" height="72" fill="#fff" />
          <polygon points="0,38 140,30 140,36 0,44" fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#cut-${id})`} fontFamily="var(--f-display), system-ui, sans-serif" fontWeight={900} fontSize="64" letterSpacing="-3">
        <text x="2" y="58" fill={letters}>tada<tspan fill="#FEEE00" stroke={bangStroke} strokeWidth={on === "white" ? 1.5 : 0} dx="2">!</tspan></text>
      </g>
    </svg>
  );
}

export function IconMark({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Tada icon" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="14" fill="#1F3FBF" />
      <text x="8" y="46" fontFamily="system-ui, sans-serif" fontWeight={900} fontSize="38" fill="#fff" letterSpacing="-2">t</text>
      <text x="32" y="46" fontFamily="system-ui, sans-serif" fontWeight={900} fontSize="38" fill="#FEEE00">!</text>
    </svg>
  );
}
