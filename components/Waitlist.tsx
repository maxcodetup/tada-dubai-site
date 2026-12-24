"use client";
import { useState } from "react";
import { track } from "@vercel/analytics";
import { content } from "@/lib/content";

type Status = "idle" | "sending" | "done" | "error";

export default function Waitlist() {
  const [status, setStatus] = useState<Status>("idle");
  const [area, setArea] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const body = Object.fromEntries(form.entries());
    setArea(String(body.area || ""));
    setStatus("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      track("waitlist_submit", { area: String(body.area || "") });
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-card bg-white text-ink p-8 sm:p-12">
        <p className="display text-4xl sm:text-5xl text-blue">You’re in.</p>
        <p className="mt-4 text-lg">
          We’ll message you the day your {area || "area"} kitchen opens.
        </p>
      </div>
    );
  }

  const field = "w-full rounded-xl border-2 border-transparent bg-white px-4 py-3.5 text-ink placeholder:text-muted focus:border-yellow focus:outline-none";
  const lab = "label text-white/90 mb-1.5 block";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      <div>
        <label htmlFor="name" className={lab}>Name</label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="mobile" className={lab}>Mobile (+971)</label>
        <input
          id="mobile" name="mobile" type="tel" required autoComplete="tel"
          inputMode="tel" placeholder="+971 5X XXX XXXX"
          pattern="^(\+971|00971|0)?\s?5[0-9]\s?[0-9]{3}\s?[0-9]{4}$"
          title="UAE mobile, e.g. +971 50 123 4567"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="email" className={lab}>Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="area" className={lab}>Area</label>
        <select id="area" name="area" required defaultValue="" className={field}>
          <option value="" disabled>Choose your area</option>
          {content.areas.map((a) => <option key={a}>{a}</option>)}
          <option>{content.waitlist.elsewhere}</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="building" className={lab}>Building / tower (optional)</label>
        <input id="building" name="building" className={field} />
      </div>
      {/* honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="sm:col-span-2 flex flex-col gap-3">
        <button
          type="submit" disabled={status === "sending"}
          className="rounded-full bg-yellow px-8 py-4 font-black text-ink text-lg hover:brightness-95 disabled:opacity-60 sm:w-fit"
        >
          {status === "sending" ? "Saving…" : content.waitlist.button}
        </button>
        {error && <p role="alert" className="text-yellow font-medium">{error}</p>}
        <p className="text-white/80 text-sm">{content.waitlist.note}</p>
      </div>
    </form>
  );
}
