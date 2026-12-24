"use client";
import { useEffect, useState } from "react";

const TOTAL = 600; // 10:00 in seconds

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export default function Countdown() {
  const [elapsed, setElapsed] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) { setElapsed(TOTAL); return; }
    // Compressed demo: the 10:00 runs down over ~6 seconds on load, then holds on "ta-da!"
    const start = performance.now();
    const DURATION = 6000;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      setElapsed(Math.round(p * TOTAL));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const remaining = TOTAL - elapsed;
  const cook = Math.max(0, 300 - elapsed);
  const ride = elapsed <= 300 ? 300 : Math.max(0, TOTAL - elapsed);
  const done = remaining === 0;

  return (
    <div className="relative inline-block max-w-full" role="timer" aria-label="Ten minute countdown demo">
      <div className="label text-white/80 mb-2">Order to lobby</div>
      <div className="relative font-display text-yellow tabular-nums leading-none text-[22vw] sm:text-[9rem] font-extrabold tracking-tight">
        {done ? <span className="display text-[16vw] sm:text-[7rem]">ta-da!</span> : fmt(remaining)}
        {done && !reduced && (
          <span aria-hidden="true" className="burst absolute inset-0 rounded-2xl border-4 border-yellow" />
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-3 label">
        <span className={`rounded-full border px-3 py-1 ${elapsed < 300 ? "bg-yellow text-ink border-yellow" : "border-white/40 text-white/70"}`}>
          Cook {fmt(cook)}
        </span>
        <span className={`rounded-full border px-3 py-1 ${elapsed >= 300 && !done ? "bg-yellow text-ink border-yellow" : "border-white/40 text-white/70"}`}>
          Ride {fmt(ride)}
        </span>
      </div>
    </div>
  );
}
