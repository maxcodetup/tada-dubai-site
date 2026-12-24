import { NextResponse } from "next/server";

// Waitlist endpoint.
// Set WAITLIST_FORM_ENDPOINT (e.g. a Formspree URL) in Vercel env vars to forward submissions.
// TODO: confirm the real destination before launch.
export const runtime = "nodejs";

const UAE_MOBILE = /^(\+971|00971|0)?\s?5[0-9]\s?[0-9]{3}\s?[0-9]{4}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let data: Record<string, string>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (data.company) return NextResponse.json({ ok: true }); // honeypot

  const name = (data.name || "").trim();
  const mobile = (data.mobile || "").trim();
  const email = (data.email || "").trim();
  const area = (data.area || "").trim();
  const building = (data.building || "").trim();

  if (!name || name.length > 120) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!UAE_MOBILE.test(mobile)) return NextResponse.json({ error: "Please enter a UAE mobile number." }, { status: 400 });
  if (!EMAIL.test(email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  if (!area) return NextResponse.json({ error: "Please choose your area." }, { status: 400 });

  const endpoint = process.env.WAITLIST_FORM_ENDPOINT;
  if (!endpoint) {
    // No destination configured yet: log so nothing is silently lost in preview.
    console.warn("WAITLIST_FORM_ENDPOINT not set. Submission:", { name, mobile, email, area, building });
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, mobile, email, area, building, source: "tada-dubai-site" }),
    });
    if (!res.ok) throw new Error(`Upstream ${res.status}`);
    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("Waitlist forward failed", err);
    return NextResponse.json({ error: "We couldn’t save that. Please try again." }, { status: 502 });
  }
}
