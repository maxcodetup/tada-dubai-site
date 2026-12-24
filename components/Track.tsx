"use client";
import { track } from "@vercel/analytics";

export default function TrackLink({ href, event, className, children }: { href: string; event: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} className={className} onClick={() => track(event)}>
      {children}
    </a>
  );
}
