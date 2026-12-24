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
      {/* Legibility scrim: strong behind the copy, lighter on the right */}
      <div className="absolute inset-0 bg-blue/40 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-r from-blue/95 via-blue/55 to-transparent max-lg:from-blue/80 max-lg:to-blue/80" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-blue/80 to-transparent" />
    </div>
  );
}
