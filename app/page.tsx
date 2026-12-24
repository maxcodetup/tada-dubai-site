import { content as c } from "@/lib/content";
import { Wordmark } from "@/components/Logo";
import { Fig } from "@/components/Figures";
import Countdown from "@/components/Countdown";
import HeroVideo from "@/components/HeroVideo";
import { FoodBowl, FoodShawarma, FoodBiryani, FoodBeef } from "@/components/FoodFigures";
import Waitlist from "@/components/Waitlist";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import TrackLink from "@/components/Track";

const cta = "inline-block rounded-full px-7 py-3.5 font-bold text-lg";

export default function Home() {
  const ticker = [...c.ticker, ...c.ticker];
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-yellow focus:text-ink focus:p-3">Skip to content</a>

      {/* 4.1 Nav */}
      <header className="absolute inset-x-0 top-0 z-30">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Main">
          <a href="#top" aria-label="Tada home"><Wordmark on="blue" className="h-[43px] w-auto sm:h-[53px]" /></a>
          <ul className="hidden items-center gap-8 text-white md:flex">
            {c.nav.map((n) => (
              <li key={n.href}><a href={n.href} className="font-medium hover:underline">{n.label}</a></li>
            ))}
          </ul>
          <TrackLink href="#waitlist" event="cta_nav_waitlist" className="rounded-full bg-yellow px-4 py-2.5 text-sm font-bold text-ink sm:px-6 sm:text-base">
            Join the waitlist
          </TrackLink>
        </nav>
      </header>

      <main id="main">
        {/* 4.2 Hero */}
        <section id="top" className="relative overflow-hidden bg-blue text-white slash-bottom pb-[8vw]">
          <HeroVideo />
          <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
            <p className="label text-yellow">Dubai · Launching {c.launchMonth} {c.launchYear}</p>
            <h1 className="mt-5 max-w-4xl">{c.hero.headline}</h1>
            <p className="mt-6 max-w-xl text-lg text-white/90 sm:text-xl">{c.hero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <TrackLink href="#waitlist" event="cta_hero_waitlist" className={`${cta} bg-yellow text-ink`}>Join the waitlist</TrackLink>
              <TrackLink href="#kitchens" event="cta_hero_area_check" className={`${cta} border-2 border-white text-white`}>Is my building in?</TrackLink>
            </div>
            <div className="mt-12">
              <Countdown />
            </div>
          </div>
        </section>

        {/* Ticker */}
        <div className="overflow-hidden bg-ink py-3 text-yellow" aria-hidden="true">
          <div className="ticker-track flex gap-8 label">
            {ticker.map((t, i) => (<span key={i} className="whitespace-nowrap">{t} ⟶</span>))}
          </div>
        </div>

        {/* 4.3 Gap */}
        <section className="dot-grid on-white py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal>
              <p className="label text-blue">{c.gap.label}</p>
              <h2 className="mt-4">{c.gap.headline}</h2>
              <p className="mt-6 max-w-3xl text-lg text-muted sm:text-xl">{c.gap.body}</p>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-3">
              {c.gap.stats.map((s, i) => (
                <Reveal key={s.n + i} delay={i * 0.08}>
                  <div className="h-full rounded-card bg-blue-soft p-7">
                    <p className="font-display text-5xl font-extrabold text-blue">{s.n}</p>
                    <p className="mt-3 text-muted">{s.t}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4.4 Origin beats */}
        <section className="bg-blue py-24 text-white slash-both sm:py-36">
          <div className="mx-auto max-w-5xl space-y-20 px-5 sm:space-y-32 sm:px-8">
            {c.beats.map((b, i) => (
              <Reveal key={i}>
                <p className="label text-yellow">0{i + 1}</p>
                <p className="display mt-3 text-[clamp(2rem,6.5vw,5rem)]">{b}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4.5 Launching first in */}
        <section id="kitchens" className="on-white py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <p className="label text-blue">{c.launching.label}</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {c.areas.map((a) => (
                <li key={a} className="rounded-full border-2 border-blue px-5 py-2 font-bold text-blue">{a}</li>
              ))}
            </ul>
            <p className="mt-6 text-lg text-muted">{c.launching.line}</p>
          </div>
        </section>

        {/* 4.6 How it works */}
        <section id="how" className="bg-blue-soft py-24 slash-both sm:py-36">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal><h2>{c.how.headline}</h2></Reveal>
            <ol className="relative mt-14 grid gap-6 md:grid-cols-4">
              {c.how.steps.map((s, i) => (
                <li key={s.time}>
                  <Reveal delay={i * 0.1} className="h-full">
                    <div className="card-cut h-full bg-white p-6">
                      <p className="font-display text-4xl font-extrabold text-blue">{s.time}</p>
                      <h3 className="mt-3">{s.title}</h3>
                      <p className="mt-2 text-muted">{s.body}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-muted">{c.how.small}</p>
          </div>
        </section>

        {/* 4.7 Pillars */}
        <section className="dot-grid on-white py-24 sm:py-32">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-2 sm:px-8">
            {c.pillars.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.08}>
                <article className="h-full rounded-card bg-blue-soft p-7">
                  <Fig name={p.fig as "pod" | "tech" | "prep" | "rider"} className="h-40 w-auto" />
                  <h3 className="mt-4">{p.title}</h3>
                  <p className="mt-2 text-muted">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4.8 Promise */}
        <section className="bg-ink py-24 text-white slash-both sm:py-36">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal><h2>{c.promise.headline}</h2></Reveal>
            <ul className="mt-12 space-y-6">
              {c.promise.bullets.map((b) => (
                <li key={b} className="flex gap-4 text-lg sm:text-xl">
                  <span className="mt-2 h-3 w-3 shrink-0 rotate-[20deg] bg-yellow" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4.9 Menu teaser */}
        <section className="on-white py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal>
              <h2>{c.menu.headline}</h2>
              <p className="mt-6 max-w-3xl text-lg text-muted sm:text-xl">{c.menu.body}</p>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {c.menu.tiles.map((t) => {
                const Food = { bowls: FoodBowl, shawarma: FoodShawarma, biryani: FoodBiryani, beef: FoodBeef }[t.key as "bowls"];
                return (
                  <div key={t.key} className="flex flex-col rounded-card bg-blue-soft p-4 sm:p-5">
                    <Food className="h-auto w-full" />
                    <h3 className="mt-3">{t.name}</h3>
                    <p className="mt-1.5 text-[15px] leading-snug text-muted">{t.line}</p>
                    <span className="label mt-3 text-blue">Coming soon</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4.10 Waitlist */}
        <section id="waitlist" className="bg-blue py-24 text-white slash-both sm:py-36">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <h2>{c.waitlist.headline}</h2>
            <p className="mb-10 mt-5 max-w-2xl text-lg text-white/90 sm:text-xl">{c.waitlist.sub}</p>
            <Waitlist />
          </div>
        </section>

        {/* 4.11 Careers */}
        <section id="careers" className="on-white py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal><h2>{c.careers.headline}</h2></Reveal>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.careers.roles.map((r) => (
                <li key={r}>
                  <TrackLink href={c.careersLink} event={`careers_${r}`} className="card-cut block bg-blue-soft p-6 text-lg font-bold hover:bg-blue hover:text-white">
                    {r} <span aria-hidden="true">→</span>
                  </TrackLink>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-muted">{c.careers.line}</p>
          </div>
        </section>

        {/* 4.12 FAQ */}
        <section id="faq" className="dot-grid on-white pb-24 sm:pb-32">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 className="mb-8">Questions</h2>
            <Faq />
          </div>
        </section>

        {/* 4.13 Updates strip: hidden until true (placeholder per brief) */}
        {/* TODO: show "BUILDING IN DUBAI — First Tada kitchen fit-out underway" once it is true */}
      </main>

      {/* 4.14 Footer */}
      <footer className="bg-ink pb-10 pt-16 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-4">
            <div><Wordmark on="blue" className="h-[58px] w-auto" /></div>
            <div>
              <p className="label text-yellow">Tada</p>
              <ul className="mt-3 space-y-2">
                <li><a href="#how" className="hover:underline">How it works</a></li>
                <li><a href="#kitchens" className="hover:underline">Kitchens</a></li>
                <li><a href="#careers" className="hover:underline">Careers</a></li>
                <li><a href="#" className="hover:underline">Press kit {/* TODO: link */}</a></li>
              </ul>
            </div>
            <div>
              <p className="label text-yellow">Contact</p>
              <ul className="mt-3 space-y-2">
                <li><a href={`mailto:${c.email}`} className="hover:underline">{c.email}</a></li>
              </ul>
              <p className="label mt-6 text-yellow">Legal</p>
              <ul className="mt-3 space-y-2">
                <li><a href="#" className="hover:underline">Privacy {/* TODO: page */}</a></li>
                <li><a href="#" className="hover:underline">Terms {/* TODO: page */}</a></li>
              </ul>
            </div>
            <div>
              <p className="label text-yellow">Social</p>
              <ul className="mt-3 space-y-2">
                <li><a href={c.social.instagram} className="hover:underline">Instagram</a></li>
                <li><a href={c.social.linkedin} className="hover:underline">LinkedIn</a></li>
                <li><a href={c.social.tiktok} className="hover:underline">TikTok</a></li>
              </ul>
            </div>
          </div>
          <p className="mt-12 text-sm text-white/70">© 2026 Tada · Made in Dubai · {c.tradeLicence}</p>
          <p className="label mt-2 text-[0.65rem] text-white/50">{c.footerEgg}</p>
        </div>
      </footer>
    </>
  );
}
