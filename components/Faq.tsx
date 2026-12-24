"use client";
import { useState } from "react";
import { content } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const areas = content.areas.join(", ");
  return (
    <div className="divide-y-2 divide-ink/10 border-y-2 border-ink/10">
      {content.faq.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-start font-display text-lg font-bold sm:text-xl"
              >
                {f.q}
                <span aria-hidden="true" className="label shrink-0 text-blue">{isOpen ? "−" : "+"}</span>
              </button>
            </h3>
            <div id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} hidden={!isOpen} className="pb-6 pe-10 text-muted">
              {f.a.replace("{areas}", areas)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
