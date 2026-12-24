/** Looping brand-motion background for the hero. Decorative: muted, no controls, hidden from AT. */
export default function HeroVideo() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover object-[60%_center] opacity-100 motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero-poster.jpg"
      >
        <source src="/hero-loop.webm" type="video/webm" />
        <source src="/hero-loop.mp4" type="video/mp4" />
      </video>
      {/* Reduced-motion users get the still frame */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/hero-poster.jpg" alt="" className="absolute inset-0 hidden h-full w-full object-cover object-[60%_center] motion-reduce:block" />
      {/* Neutral legibility mask (no colour tint): even dim + a little extra behind the copy */}
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent max-lg:from-black/25 max-lg:to-black/25" />
    </div>
  );
}
